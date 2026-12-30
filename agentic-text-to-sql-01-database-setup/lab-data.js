window.SQL_LAB_DATA = {
  "tables": {
    "departments": {
      "columns": [
        "id",
        "name"
      ],
      "rows": [
        [
          1,
          "Engineering"
        ],
        [
          2,
          "Operations"
        ]
      ],
      "schema": [
        {
          "name": "id",
          "type": "INTEGER",
          "pk": true,
          "required": false,
          "fk": null
        },
        {
          "name": "name",
          "type": "TEXT",
          "pk": false,
          "required": true,
          "fk": null
        }
      ]
    },
    "employees": {
      "columns": [
        "id",
        "name",
        "department_id",
        "salary"
      ],
      "rows": [
        [
          101,
          "Maya",
          1,
          95000
        ],
        [
          102,
          "Leo",
          1,
          82000
        ],
        [
          103,
          "Nina",
          2,
          72000
        ],
        [
          104,
          "Sam",
          2,
          68000
        ]
      ],
      "schema": [
        {
          "name": "id",
          "type": "INTEGER",
          "pk": true,
          "required": false,
          "fk": null
        },
        {
          "name": "name",
          "type": "TEXT",
          "pk": false,
          "required": true,
          "fk": null
        },
        {
          "name": "department_id",
          "type": "INTEGER",
          "pk": false,
          "required": true,
          "fk": "departments.id"
        },
        {
          "name": "salary",
          "type": "INTEGER",
          "pk": false,
          "required": true,
          "fk": null
        }
      ]
    }
  },
  "queries": {
    "employees": {
      "title": "Read employee records",
      "command": "python database.py query sample.db employees",
      "result": {
        "columns": [
          "id",
          "name",
          "salary"
        ],
        "rows": [
          [
            101,
            "Maya",
            95000
          ],
          [
            102,
            "Leo",
            82000
          ],
          [
            103,
            "Nina",
            72000
          ],
          [
            104,
            "Sam",
            68000
          ]
        ]
      },
      "stdout": "{\"columns\": [\"id\", \"name\", \"salary\"], \"rows\": [[101, \"Maya\", 95000], [102, \"Leo\", 82000], [103, \"Nina\", 72000], [104, \"Sam\", 68000]]}",
      "step": 27,
      "sql": "SELECT id, name, salary FROM employees ORDER BY id",
      "parameters": []
    },
    "department": {
      "title": "Filter by department",
      "command": "python database.py query sample.db department",
      "result": {
        "columns": [
          "name",
          "department"
        ],
        "rows": [
          [
            "Maya",
            "Engineering"
          ],
          [
            "Leo",
            "Engineering"
          ]
        ]
      },
      "stdout": "{\"columns\": [\"name\", \"department\"], \"rows\": [[\"Maya\", \"Engineering\"], [\"Leo\", \"Engineering\"]]}",
      "step": 28,
      "sql": "SELECT e.name, d.name AS department FROM employees e JOIN departments d ON e.department_id = d.id WHERE d.name = ? ORDER BY e.id",
      "parameters": [
        "Engineering"
      ]
    },
    "average": {
      "title": "Calculate department averages",
      "command": "python database.py query sample.db average",
      "result": {
        "columns": [
          "department",
          "average_salary"
        ],
        "rows": [
          [
            "Engineering",
            88500.0
          ],
          [
            "Operations",
            70000.0
          ]
        ]
      },
      "stdout": "{\"columns\": [\"department\", \"average_salary\"], \"rows\": [[\"Engineering\", 88500.0], [\"Operations\", 70000.0]]}",
      "step": 29,
      "sql": "SELECT d.name AS department, AVG(e.salary) AS average_salary FROM employees e JOIN departments d ON e.department_id = d.id GROUP BY d.id, d.name ORDER BY d.id",
      "parameters": []
    }
  },
  "resultStep": 39
};
