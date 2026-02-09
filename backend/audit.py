from backend.db import get_db_connection

def log_action(user_id, action):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO audit_logs (user_id, action)
        VALUES (%s, %s)
    """, (user_id, action))

    conn.commit()
    cursor.close()
    conn.close()


def log_event(user_id, action, amount, event_type):
    """
    DevSecOps Audit Log
    """
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO audit_logs (user_id, action, amount)
        VALUES (%s, %s, %s)
    """, (
        user_id,
        f"{event_type}: {action}",
        amount
    ))

    conn.commit()
    cursor.close()
    conn.close()
