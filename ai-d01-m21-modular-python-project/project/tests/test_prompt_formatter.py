import pytest

from prompt_formatter.cli import main
from prompt_formatter.config import load_model
from prompt_formatter.formatter import format_record


@pytest.fixture
def local_config(tmp_path, monkeypatch):
    monkeypatch.delenv("FORMAT_MODEL", raising=False)
    path = tmp_path / "config.toml"
    path.write_text('model = "fixture-model"\n', encoding="utf-8")
    return path


def test_format_record():
    assert format_record("  Hello  ", "demo") == "[demo] Hello"


def test_blank_prompt():
    with pytest.raises(ValueError, match="Prompt cannot be empty"):
        format_record("   ", "demo")


def test_config_file(local_config):
    assert load_model(local_config) == "fixture-model"


def test_config_override(local_config, monkeypatch):
    monkeypatch.setenv("FORMAT_MODEL", " override ")
    assert load_model(local_config) == "override"


def test_missing_config(local_config):
    with pytest.raises(FileNotFoundError):
        load_model(local_config.parent / "missing.toml")


def test_invalid_override(local_config, monkeypatch):
    monkeypatch.setenv("FORMAT_MODEL", " ")
    with pytest.raises(ValueError, match="Model must be nonempty"):
        load_model(local_config)


def test_mixed_cli(local_config, tmp_path, monkeypatch, capsys):
    records = tmp_path / "prompts.txt"
    records.write_text(" Hello \n\n", encoding="utf-8")
    monkeypatch.chdir(tmp_path)
    monkeypatch.setattr("sys.argv", ["prompt-format", "--input", "prompts.txt",
                                    "--config", local_config.name])
    assert main() == 1
    result = capsys.readouterr()
    assert result.out == "[fixture-model] Hello\n"
    assert result.err == "Record 2: Prompt cannot be empty.\n"
