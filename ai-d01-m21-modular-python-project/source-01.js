window.MINI_SOURCE_PARTS = {
  "pyproject.toml": {
    "text": "[build-system]\nrequires = [\"setuptools==80.9.0\"]\nbuild-backend = \"setuptools.build_meta\"\n\n[project]\nname = \"prompt-formatter\"\nversion = \"0.1.0\"\nrequires-python = \">=3.12,<3.13\"\ndependencies = []\n\n[project.scripts]\nprompt-format = \"prompt_formatter.cli:main\"\n\n[tool.setuptools.packages.find]\nwhere = [\"src\"]\n\n[dependency-groups]\ndev = [\"pytest==8.3.5\"]\n"
  },
  "src/prompt_formatter/__init__.py": {
    "text": "__version__ = \"0.1.0\"\n"
  },
  "src/prompt_formatter/formatter.py": {
    "text": "def format_record(prompt: str, model: str) -> str:\n    prompt = prompt.strip()\n    if not prompt:\n        raise ValueError(\"Prompt cannot be empty.\")\n    return f\"[{model}] {prompt}\"\n"
  },
  "src/prompt_formatter/config.py": {
    "text": "import os\nimport tomllib\nfrom pathlib import Path\n\n\ndef load_model(config_path: Path) -> str:\n    model = os.getenv(\"FORMAT_MODEL\")\n    if model is None:\n        with config_path.open(\"rb\") as handle:\n            model = tomllib.load(handle).get(\"model\")\n    if not isinstance(model, str) or not model.strip():\n        raise ValueError(\"Model must be nonempty text.\")\n    return model.strip()\n"
  },
  "config.toml": {
    "text": "model = \"demo-model\"\n"
  },
  ".env.example": {
    "text": "FORMAT_MODEL=demo-model\n"
  },
  "prompts.txt": {
    "text": "Explain Python modules\n\n"
  },
  "src/prompt_formatter/cli.py": {
    "text": "import argparse\nimport sys\nfrom pathlib import Path\n\nfrom .config import load_model\nfrom .formatter import format_record\n\n\ndef main() -> int:\n    parser = argparse.ArgumentParser(description=\"Format local prompt records.\")\n    parser.add_argument(\"--input\", required=True, type=Path)\n    parser.add_argument(\"--config\", required=True, type=Path)\n    args = parser.parse_args()\n    try:\n        model = load_model(args.config)\n        records = args.input.read_text(encoding=\"utf-8\").splitlines()\n    except (OSError, ValueError) as error:\n        print(f\"Error: {error}\", file=sys.stderr)\n        return 1\n    status = 0\n    for number, prompt in enumerate(records, start=1):\n        try:\n            print(format_record(prompt, model))\n        except ValueError as error:\n            print(f\"Record {number}: {error}\", file=sys.stderr)\n            status = 1\n    return status\n"
  },
  "tests/test_prompt_formatter.py": {
    "text": "import pytest\n\nfrom prompt_formatter.cli import main\nfrom prompt_formatter.config import load_model\nfrom prompt_formatter.formatter import format_record\n\n\n@pytest.fixture\ndef local_config(tmp_path, monkeypatch):\n    monkeypatch.delenv(\"FORMAT_MODEL\", raising=False)\n    path = tmp_path / \"config.toml\"\n    path.write_text('model = \"fixture-model\"\\n', encoding=\"utf-8\")\n    return path\n\n\ndef test_format_record():\n    assert format_record(\"  Hello  \", \"demo\") == \"[demo] Hello\"\n\n\ndef test_blank_prompt():\n    with pytest.raises(ValueError, match=\"Prompt cannot be empty\"):\n        format_record(\"   \", \"demo\")\n\n\ndef test_config_file(local_config):\n    assert load_model(local_config) == \"fixture-model\"\n\n\ndef test_config_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" override \")\n    assert load_model(local_config) == \"override\"\n\n\ndef test_missing_config(local_config):\n    with pytest.raises(FileNotFoundError):\n        load_model(local_config.parent / \"missing.toml\")\n\n\ndef test_invalid_override(local_config, monkeypatch):\n    monkeypatch.setenv(\"FORMAT_MODEL\", \" \")\n    with pytest.raises(ValueError, match=\"Model must be nonempty\"):\n        load_model(local_config)\n\n\ndef test_mixed_cli(local_config, tmp_path, monkeypatch, capsys):\n    records = tmp_path / \"prompts.txt\"\n    records.write_text(\" Hello \\n\\n\", encoding=\"utf-8\")\n    monkeypatch.chdir(tmp_path)\n    monkeypatch.setattr(\"sys.argv\", [\"prompt-format\", \"--input\", \"prompts.txt\",\n                                    \"--config\", local_config.name])\n    assert main() == 1\n    result = capsys.readouterr()\n    assert result.out == \"[fixture-model] Hello\\n\"\n    assert result.err == \"Record 2: Prompt cannot be empty.\\n\"\n"
  }
};
