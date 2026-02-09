from backend.db import get_db_connection
from backend.fraud_engine import calculate_risk
from backend.audit import log_action, log_event

def process_transaction(user_id, amount, txn_type):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT balance FROM accounts WHERE user_id=%s", (user_id,))
    account = cursor.fetchone()

    if not account:
        return False, "Account not found"

    balance = float(account[0])

    if txn_type == "DEBIT" and balance < amount:
        return False, "Insufficient balance"

    new_balance = balance + amount if txn_type == "CREDIT" else balance - amount

    cursor.execute(
        "UPDATE accounts SET balance=%s WHERE user_id=%s",
        (new_balance, user_id)
    )

    cursor.execute(
        "INSERT INTO transactions (user_id, amount, txn_type, status) VALUES (%s, %s, %s, %s)",
        (user_id, amount, txn_type, "SUCCESS")
    )

    txn_id = cursor.lastrowid

    # Fraud analysis
    risk_score, alert_type = calculate_risk(amount)

    if risk_score >= 60:
        cursor.execute(
            "INSERT INTO fraud_alerts (txn_id, risk_score, alert_type) VALUES (%s, %s, %s)",
            (txn_id, risk_score, alert_type)
        )

    # DevSecOps audit
    log_action(user_id, f"{txn_type} transaction of {amount}")
    log_event(user_id, txn_type, amount, "TRANSACTION_PROCESSED")

    conn.commit()
    cursor.close()
    conn.close()

    return True, {
    "message": "Transaction successful",
    "risk_score": risk_score,
    "risk_level": (
        "HIGH" if risk_score >= 80 else
        "MEDIUM" if risk_score >= 50 else
        "LOW"
    )
}


def get_balance(user_id):
    conn = get_db_connection()
    cursor = conn.cursor()

    cursor.execute("SELECT balance FROM accounts WHERE user_id=%s", (user_id,))
    balance = cursor.fetchone()

    cursor.close()
    conn.close()
    return balance[0] if balance else 0


def get_transactions(user_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
        SELECT amount, txn_type, txn_time
        FROM transactions
        WHERE user_id = %s
        ORDER BY txn_time DESC
        LIMIT 5
    """, (user_id,))

    data = cursor.fetchall()
    cursor.close()
    conn.close()
    return data

