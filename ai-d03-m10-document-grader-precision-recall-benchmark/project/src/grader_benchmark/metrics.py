
def confusion(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:
    if expected.keys() != predicted.keys() or any(type(v) is not bool for v in [*expected.values(), *predicted.values()]):
        raise ValueError("Expected matching IDs and strict booleans.")
    tp = sum(expected[k] and predicted[k] for k in expected)
    fp = sum(not expected[k] and predicted[k] for k in expected)
    fn = sum(expected[k] and not predicted[k] for k in expected)
    tn = sum(not expected[k] and not predicted[k] for k in expected)
    return dict(tp=tp, fp=fp, fn=fn, tn=tn)

def ratio(numerator: int, denominator: int) -> float | None:
    return numerator / denominator if denominator else None

def metrics(expected: dict[str, bool], predicted: dict[str, bool]) -> dict:
    counts = confusion(expected, predicted)
    tp, fp, fn = (counts[k] for k in ("tp", "fp", "fn"))
    return dict(**counts, precision=ratio(tp, tp+fp), recall=ratio(tp, tp+fn),
                f1=ratio(2*tp, 2*tp+fp+fn), accuracy=ratio(tp+counts["tn"], len(expected)))
