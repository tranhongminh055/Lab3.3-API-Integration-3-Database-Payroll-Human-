import pyodbc
import mysql.connector

# ============================================
# KẾT NỐI SQL SERVER (HUMAN)
# Hàm này tạo kết nối tới DB HUMAN bằng ODBC
# ============================================
def get_sqlserver_connection():
	try:
		conn = pyodbc.connect(
			"DRIVER={ODBC Driver 17 for SQL Server};"
			"SERVER=localhost\\SQLEXPRESS;"
			"DATABASE=HUMAN;"
			"Trusted_Connection=yes;"
			"Encrypt=yes;"
			"TrustServerCertificate=yes;"
		)
		return conn
	except Exception as e:
		print("Lỗi kết nối SQL Server:", str(e))
		raise


# ============================================
# KẾT NỐI MYSQL (PAYROLL)
# Dùng mysql.connector với autocommit = False
# ============================================
def get_mysql_connection():
	try:
		conn = mysql.connector.connect(
			host="localhost",
			user="root",
			password="Hieuthi22032005@",
			database="PAYROLL",
		)
		# Ensure autocommit is disabled for 2-phase-commit scenarios
		conn.autocommit = False
		return conn
	except Exception as e:
		print("Lỗi kết nối MySQL:", str(e))
		raise
