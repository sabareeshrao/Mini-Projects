from page_ingest.records import PageRecord

ANCHOR = "The emergency recovery key is stored in the blue cabinet."


def fixture() -> list[PageRecord]:
    sentences = [
        f"Section {i:03d} describes a backup check for the laboratory database."
        for i in range(120)
    ]
    sentences.insert(18, ANCHOR)
    text = " ".join(sentences)
    return [
        PageRecord("demo.pdf", 1, "i", "pdf_metadata", "text", text, text),
        PageRecord("demo.pdf", 2, "ii", "pdf_metadata", "no_text", None, None),
    ]
