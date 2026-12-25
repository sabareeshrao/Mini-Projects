from dataclasses import replace
from pathlib import Path

import pytest
from page_ingest.records import PageRecord
from page_ingest.pipeline import ingest_corpus, write_records
from corpus_benchmark.validate import load_corpus

from document_chunker.chunk import (
    ChunkConfig, aligned_spans, chunk_page, chunk_pages, normalize, tokens,
)
from document_chunker.cli import load_pages
from document_chunker.fixture import ANCHOR, fixture


@pytest.mark.parametrize("size,overlap,count", [(256, 32, 7), (512, 64, 4), (1024, 128, 2)])
def test_three_settings(size, overlap, count):
    config = ChunkConfig(size)
    chunks = chunk_pages(fixture(), config)
    assert config.overlap == overlap
    assert len(chunks) == count
    assert all(0 < c.tokens == len(tokens(c.text)) <= size for c in chunks)
    assert all(c.target_overlap == overlap for c in chunks)


@pytest.mark.parametrize("size", [256, 512, 1024])
def test_page_coverage(size):
    page = fixture()[0]
    original = normalize(page.cleaned_text)
    chunks = chunk_page(page, ChunkConfig(size))
    covered = 0
    for chunk in chunks:
        assert (chunk.file, chunk.page, chunk.page_label) == ("demo.pdf", 1, "i")
        assert chunk.label_source == page.label_source
        assert original[chunk.start:chunk.end] == chunk.text
        assert not original[covered:chunk.start].strip()
        assert chunk.overlap_chars == max(0, covered - chunk.start)
        assert chunk.end > covered
        covered = chunk.end
    assert covered == len(original)


def test_boundary_anchor_appears_in_two_chunks():
    chunks = chunk_pages(fixture(), ChunkConfig(256))
    assert ANCHOR in chunks[0].text and ANCHOR in chunks[1].text
    assert chunks[1].overlap_chars > 0


def test_deterministic_ids_and_disjoint_settings():
    pages = fixture()
    a = chunk_pages(pages, ChunkConfig(256))
    b = chunk_pages(pages, ChunkConfig(512))
    assert a == chunk_pages(pages, ChunkConfig(256))
    assert len({c.node_id for c in a + b}) == len(a + b)


def test_same_text_different_page_id():
    page = fixture()[0]
    other = replace(page, page=2)
    chunks = chunk_pages([page, other], ChunkConfig(1024))
    assert len({c.node_id for c in chunks}) == len(chunks)


@pytest.mark.parametrize("status", ["no_text", "image_only", "unreadable"])
def test_missing_text_has_no_chunks(status):
    assert chunk_page(replace(fixture()[1], status=status), ChunkConfig(256)) == []


def test_whitespace_and_literal_special_token():
    page = PageRecord("unicode.pdf", 1, "1", "physical_index", "text",
                      "  Café\n<|endoftext|>  ", "  Café\n<|endoftext|>  ")
    chunks = chunk_page(page, ChunkConfig(256))
    assert chunks[0].text == "Café <|endoftext|>"
    assert chunks[0].tokens == len(tokens(chunks[0].text))


@pytest.mark.parametrize("size", [0, 128, 257])
def test_invalid_size(size):
    with pytest.raises(ValueError, match="Size must"):
        ChunkConfig(size)


def test_duplicate_page_rejected():
    with pytest.raises(ValueError, match="Duplicate"):
        chunk_pages([fixture()[0]] * 2, ChunkConfig(256))


def test_missing_content_rejected():
    with pytest.raises(ValueError, match="without losing"):
        list(aligned_spans("first omitted last", ["first", "last"]))


def test_tail_loss_rejected():
    with pytest.raises(ValueError, match="full page"):
        list(aligned_spans("first omitted", ["first"]))


def test_real_ingestion_roundtrip(tmp_path):
    upstream = Path(__file__).resolve().parents[3] / "ai-d02-m02-page-aware-pdf-ingestion/project/fixtures"
    readers = load_corpus(upstream / "corpus.json", upstream, True)
    records = ingest_corpus(readers)
    path = tmp_path / "pages.jsonl"
    write_records(records, path)
    loaded = load_pages(path)
    assert loaded == records
    chunks = chunk_pages(loaded, ChunkConfig(256))
    assert {c.page for c in chunks} == {1, 2}
    assert {c.page_label for c in chunks} == {"i", "ii"}
    assert all(c.file == "handbook.pdf" for c in chunks)
