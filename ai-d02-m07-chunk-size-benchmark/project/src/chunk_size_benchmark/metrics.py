from dataclasses import dataclass


@dataclass(frozen=True)
class GoldQuestion:
    id: str
    question: str
    file: str
    page: int


def hit_at_k(gold: tuple[str, int], ranked: list[tuple[str, int]], k: int) -> bool:
    if type(k) is not int or k < 1:
        raise ValueError("k must be a positive integer.")
    return gold in ranked[:k]


def hit_rate(expected: set[str], outcomes: dict[str, bool]) -> float:
    if not expected or set(outcomes) != expected:
        raise ValueError("Outcomes must match the nonempty frozen ID set.")
    if any(type(value) is not bool for value in outcomes.values()):
        raise ValueError("Outcomes must be Boolean page hits.")
    return sum(outcomes.values()) / len(expected)


def winners(hit_counts: dict[int, int]) -> list[int]:
    if not hit_counts or any(type(n) is not int or n < 0 for n in hit_counts.values()):
        raise ValueError("Expected nonnegative integer hit counts.")
    best = max(hit_counts.values())
    return sorted(size for size, count in hit_counts.items() if count == best)
