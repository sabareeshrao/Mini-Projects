# Database Setup and SQL Execution using Python

Mini-project 01 of Agentic Text-to-SQL. Python 3.12 and its standard library are sufficient.
The sample SQLite database contains fictional employees and departments. Salaries are annual USD.

From this directory:
```bash
python database.py init sample.db  # use a new filename
python database.py query sample.db employees
python database.py query sample.db department
python database.py query sample.db average
python -m unittest discover -v
```

The simulator is a static teaching replay. The Database Lab displays captured outputs from the actual Python program; it does not interpret arbitrary SQL or run Python in the browser. Queries are fixed examples, the department filter is intentionally fixed to Engineering, and local query connections are read-only. There is no LLM in this foundational project.
