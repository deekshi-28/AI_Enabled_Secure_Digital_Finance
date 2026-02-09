from backend.db import get_db_connection

def get_fraud_alerts():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT f.alert_id, f.risk_score, f.alert_type, f.alert_time, t.user_id
        FROM fraud_alerts f
        JOIN transactions t ON f.txn_id = t.txn_id
    """)

    alerts = cursor.fetchall()
    cursor.close()
    conn.close()
    return alerts

def get_admin_stats():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT COUNT(*) AS users FROM users")
    users = cursor.fetchone()["users"]

    cursor.execute("SELECT COUNT(*) AS frauds FROM fraud_alerts")
    frauds = cursor.fetchone()["frauds"]

    cursor.execute("""
        SELECT MAX(amount) AS max_txn 
        FROM transactions 
        WHERE DATE(txn_time) = CURDATE()
    """)
    max_txn = cursor.fetchone()["max_txn"] or 0

    conn.close()

    return {
        "total_users": users,
        "total_frauds": frauds,
        "highest_txn": max_txn
    }

