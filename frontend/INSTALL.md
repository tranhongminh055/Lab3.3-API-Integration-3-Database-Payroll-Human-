Python dependency & ODBC driver install notes

1) Install Python packages (from project root):

```bash
pip install -r frontend/requirements.txt
```

2) Windows-specific (SQL Server/Odbc):
- Install Microsoft ODBC Driver for SQL Server (ODBC Driver 17 or 18). Download from Microsoft.
- If `pyodbc` fails to build, install Microsoft Visual C++ Build Tools or use a prebuilt wheel.

3) Verification:

```bash
python -c "import pyodbc, mysql.connector; print('ok')"
```
