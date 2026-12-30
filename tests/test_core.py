import os
import subprocess
import sys
import time
import unittest
from pathlib import Path
from urllib.request import urlopen

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
import server

class CoreTests(unittest.TestCase):
    def test_sample(self):
        r=server.analyze(server.SAMPLE)
        self.assertEqual(r["score"],64)
        self.assertIn("Dispute resolution",r["missing"])
        self.assertTrue(any(c["title"]=="Liability" and c["level"]=="High" for c in r["clauses"]))
    def test_empty(self):
        with self.assertRaises(ValueError): server.analyze(" ")
    def test_capped_liability(self):
        r=server.analyze("Liability is capped at fees paid.")
        self.assertEqual(r["clauses"][0]["level"],"Medium")
    def test_search(self):
        self.assertEqual(server.search("GDPR")[0]["scope"],"EU")
    def test_chat_context(self):
        r=server.chat("Explain the liability clause","England",server.SAMPLE,False)
        self.assertIn("without limitation",r["answer"])
    def test_draft(self):
        r=server.draft(dict(kind="NDA",partyA="Alpha",partyB="Beta",jurisdiction="UAE",purpose="Evaluation"))
        self.assertIn("Alpha",r["text"])
        self.assertIn("UAE",r["text"])
    def test_text_extract(self):
        self.assertEqual(server.extract("test.txt","SGVsbG8="),"Hello")
    def test_compare_versions(self):
        r=server.compare_versions("Payment 30 days\nEnd", "Payment 15 days\nEnd\nNotice")
        self.assertEqual([c["kind"] for c in r["changes"]],["Changed","Added"])
        self.assertIn("Payment",r["changes"][0]["topics"])
    def test_compare_identical_and_empty(self):
        self.assertTrue(server.compare_versions("Same", "Same")["unchanged"])
        with self.assertRaises(ValueError): server.compare_versions("", "Text")
    def test_story_matches_in_jurisdiction(self):
        r=server.match_story("I am a driver in the UK and called self-employed. What is my worker status?","UK")
        self.assertTrue(r["matches"])
        self.assertTrue(all(c["jurisdiction"]=="UK" for c in r["matches"]))
        self.assertIn("Worker classification",r["issues"])
    def test_story_no_unsupported_cases(self):
        r=server.match_story("My employer has not paid my salary in Dubai.","UAE")
        self.assertEqual(r["matches"],[])
        self.assertEqual(r["portal"]["name"],"Dubai Courts")
        with self.assertRaises(ValueError): server.match_story("Hi","UK")

if __name__=="__main__": unittest.main()
