import sqlite3
import tempfile
import unittest
from pathlib import Path
from database import initialize, query

class DatabaseTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.path = Path(self.temp.name) / "test.db"
        initialize(self.path)

    def test_employees(self):
        result = query(self.path, "employees")
        self.assertEqual(result["columns"], ["id", "name", "salary"])
        self.assertEqual(len(result["rows"]), 4)
        self.assertEqual(result["rows"][0], (101, "Maya", 95000))

    def test_department(self):
        result = query(self.path, "department")
        self.assertEqual(result["rows"], [
            ("Maya", "Engineering"), ("Leo", "Engineering")
        ])

    def test_average(self):
        result = query(self.path, "average")
        self.assertEqual(result["rows"], [
            ("Engineering", 88500.0), ("Operations", 70000.0)
        ])

    def test_existing_file(self):
        with self.assertRaises(FileExistsError):
            initialize(self.path)

    def test_missing_file(self):
        with self.assertRaises(sqlite3.OperationalError):
            query(Path(self.temp.name) / "absent.db", "employees")

    def test_unknown_query(self):
        with self.assertRaises(KeyError):
            query(self.path, "unapproved")
