import unittest
from types import SimpleNamespace
from unittest.mock import Mock, patch

from app import answer, request_text


class AppTests(unittest.TestCase):
    def test_demo_reply(self):
        self.assertEqual(
            answer("What is an LLM?"),
            "An LLM is a large language model that generates text.",
        )

    def test_demo_fallback(self):
        self.assertEqual(answer("  Explain tokens  "), "Demo received: Explain tokens")

    def test_blank_prompt(self):
        with self.assertRaisesRegex(ValueError, "Prompt cannot be empty"):
            answer("   ")

    def test_api_request(self):
        client = Mock()
        client.responses.create.return_value = SimpleNamespace(output_text="Sample AI text")
        self.assertEqual(request_text(client, "test-model", "Hello"), "Sample AI text")
        client.responses.create.assert_called_once_with(
            model="test-model",
            input="Hello",
            max_output_tokens=150,
            store=False,
        )

    def test_empty_model_output(self):
        client = Mock()
        client.responses.create.return_value = SimpleNamespace(output_text=" ")
        with self.assertRaisesRegex(ValueError, "no text"):
            request_text(client, "test-model", "Hello")

    def test_missing_configuration(self):
        with patch.dict("os.environ", {}, clear=True):
            with self.assertRaisesRegex(ValueError, "OPENAI_API_KEY"):
                answer("Hello", live=True)
