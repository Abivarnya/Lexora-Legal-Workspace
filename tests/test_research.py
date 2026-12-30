import unittest
from unittest.mock import patch

import server


class ResearchTests(unittest.TestCase):
    def test_library_finds_indian_statutes(self):
        results = server.library_search("Indian Contract Act")
        self.assertTrue(any(r["title"] == "Indian Contract Act, 1872" for r in results))

    def test_library_includes_case_records(self):
        results = server.library_search("")
        self.assertTrue(any(r["type"] == "Case" for r in results))
        self.assertTrue(all(r.get("url") for r in results))

    def test_model_receives_depth_and_history(self):
        with patch.object(server, "gemini", return_value="Answer") as model:
            result = server.chat("What next?", "India", "", True, depth="Detailed",
                                 history=[{"question": "Earlier question", "answer": "Earlier answer"}])
        self.assertEqual(result["answer"], "Answer")
        prompt = model.call_args.args[0]
        self.assertIn("Detailed", prompt)
        self.assertIn("Earlier question", prompt)

    def test_short_local_search_limits_sources(self):
        result = server.chat("privacy personal data", "EU", "", False, depth="Short")
        self.assertLessEqual(len(result["sources"]), 1)
