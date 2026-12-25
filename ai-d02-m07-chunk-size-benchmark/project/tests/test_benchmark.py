from types import SimpleNamespace

import pytest

from local_text_embedding.records import Embedding
from page_ingest.records import PageRecord

from chunk_size_benchmark.benchmark import run_benchmark
from chunk_size_benchmark.metrics import GoldQuestion, hit_at_k, hit_rate, winners
from chunk_size_benchmark.window import MAX_TOKENS, POLICY, WindowEncoder, windows


class CharTokenizer:
    def encode(self, text, add_special_tokens=True):
        count = len(text) + (2 if add_special_tokens else 0)
        return SimpleNamespace(ids=list(range(count)), offsets=[(i, i + 1) for i in range(len(text))])


class ToyEncoder:
    model_id = "test:geometry-v1"
    tokenizer = CharTokenizer()

    def encode(self, text, *, query=False):
        if len(self.tokenizer.encode(text).ids) > MAX_TOKENS:
            raise ValueError("Too many tokens.")
        vector = (1.0, 0.0) if "database" in text else (0.0, 1.0)
        return Embedding(self.model_id, vector)


def test_exact_page_hit_at_five():
    gold = ("a.pdf", 2)
    ranked = [("b.pdf", 2), ("a.pdf", 1), ("a.pdf", 2)]
    assert hit_at_k(gold, ranked, 5)
    assert not hit_at_k(gold, ranked, 2)


def test_rank_six_is_not_a_hit():
    gold = ("a.pdf", 2)
    ranked = [("a.pdf", 1)] * 5 + [gold]
    assert not hit_at_k(gold, ranked, 5)


def test_duplicate_chunks_count_once_per_question():
    gold = ("a.pdf", 2)
    assert hit_rate({"Q1", "Q2"}, {"Q1": hit_at_k(gold, [gold] * 5, 5), "Q2": False}) == 0.5


@pytest.mark.parametrize("k", [0, -1, True, 1.5])
def test_invalid_k(k):
    with pytest.raises(ValueError, match="positive integer"):
        hit_at_k(("a.pdf", 1), [], k)


@pytest.mark.parametrize("ids,outcomes", [
    (set(), {}), ({"Q1"}, {}), ({"Q1"}, {"Q1": True, "Q2": False}),
    ({"Q1"}, {"Q1": 1}),
])
def test_invalid_outcome_denominator(ids, outcomes):
    with pytest.raises(ValueError):
        hit_rate(ids, outcomes)


def test_winner_and_tie_are_measured():
    assert winners({256: 12, 512: 14, 1024: 13}) == [512]
    assert winners({256: 14, 512: 10, 1024: 14}) == [256, 1024]


def test_empty_results_are_miss():
    assert not hit_at_k(("a.pdf", 1), [], 5)


def test_window_no_character_loss_and_limit():
    text = "database " * 180 + "end"
    parts = windows(text, CharTokenizer())
    assert len(parts) > 1 and "".join(parts) == text
    assert all(len(CharTokenizer().encode(p).ids) <= MAX_TOKENS for p in parts)


def test_window_single_pass_and_empty_guard():
    assert windows("database", CharTokenizer()) == ["database"]
    with pytest.raises(ValueError, match="empty"):
        windows("   ", CharTokenizer())


def test_pooled_chunks_and_query_share_policy_identity():
    encoder = WindowEncoder(ToyEncoder())
    text = "database " * 180 + "end"
    doc = encoder.encode(text)
    query = encoder.encode("database", query=True)
    assert encoder.window_counts[text] > 1
    assert doc.model_id == query.model_id == ToyEncoder.model_id + ":" + POLICY
    assert doc.values[0] ** 2 + doc.values[1] ** 2 == pytest.approx(1)


def test_controlled_three_index_fixture():
    pages = [PageRecord("a.pdf", i, str(i), "physical_index", "text", text, text)
             for i, text in [(1, "database index enables fast search."), (2, "A tropical bird eats fruit.")]]
    questions = (GoldQuestion("Q1", "database", "a.pdf", 1),)
    result = run_benchmark(pages, questions, {"fixture": "yes"}, WindowEncoder(ToyEncoder()))
    assert result["query_ids"] == ["Q1"] and result["k"] == 5
    assert result["winning_sizes"] == [256, 512, 1024]
    assert [c["target_overlap"] for c in result["configs"]] == [32, 64, 128]
    for config in result["configs"]:
        assert config["point_count"] == 2 and config["hit_count"] == 1
        assert config["questions"][0]["retrieved"][0]["page"] == 1
        assert config["hit_rate_at_5"] == 1.0
