from flask import Flask, request, jsonify
from flask_cors import CORS

from backend.auth import authenticate_user
from backend.transactions import process_transaction, get_balance, get_transactions
from backend.admin import get_fraud_alerts, get_admin_stats


app = Flask(__name__)
CORS(app)   # ✅ APPLY CORS TO THE REAL APP

@app.route('/')
def home():
    return "Backend Running with Authentication Module"

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = authenticate_user(email, password)

    if user:
        return jsonify({
            "success": True,
            "user": user
        })
    else:
        return jsonify({
            "success": False
        }), 401

@app.route('/transaction', methods=['POST'])
def transaction():
    data = request.json
    success, response = process_transaction(
        data['user_id'],
        float(data['amount']),
        data['txn_type']
    )

    if success:
        return jsonify(response)
    else:
        return jsonify(response), 400

@app.route('/admin/fraud-alerts', methods=['GET'])
def fraud_alerts():
    return jsonify(get_fraud_alerts())

@app.route('/balance/<int:user_id>', methods=['GET'])
def view_balance(user_id):
    return jsonify({
        "user_id": user_id,
        "balance": get_balance(user_id)
    })

@app.route('/transactions/<int:user_id>', methods=['GET'])
def user_transactions(user_id):
    return jsonify(get_transactions(user_id))

@app.route('/admin/stats', methods=['GET'])
def admin_stats():
    return jsonify(get_admin_stats())


if __name__ == '__main__':
    app.run(debug=True)
