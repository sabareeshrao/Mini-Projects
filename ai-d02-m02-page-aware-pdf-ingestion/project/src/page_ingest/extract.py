from pypdf import PdfReader

from .records import PageRecord


def extract_pages(filename: str, reader: PdfReader) -> list[PageRecord]:
    count = len(reader.pages)
    labels = [str(index) for index in range(1, count + 1)]
    label_source = "physical_index"
    try:
        if "/PageLabels" in reader.trailer["/Root"]:
            supplied = reader.page_labels
            if len(supplied) == count and all(isinstance(label, str) and label for label in supplied):
                labels, label_source = supplied, "pdf_metadata"
    except Exception:
        # Broken label metadata cannot change one-based physical identities.
        pass
    records = []
    for index, page in enumerate(reader.pages):
        raw = None
        error = None
        try:
            raw = page.extract_text()
            if raw and raw.strip():
                status = "text"
            elif len(page.images):
                status = "image_only"
            else:
                status = "no_text"
        except Exception as exc:
            status, error = "unreadable", type(exc).__name__
        record = PageRecord(
            file=filename, page=index + 1, page_label=labels[index],
            label_source=label_source, status=status, raw_text=raw,
            cleaned_text=raw, error=error,
        )
        records.append(record)
    return records
