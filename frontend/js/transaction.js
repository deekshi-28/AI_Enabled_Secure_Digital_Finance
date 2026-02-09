function sendTransaction() {
    fetch("http://127.0.0.1:5000/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: 1,
            amount: document.getElementById("amount").value,
            txn_type: document.getElementById("type").value
        })
    })
    .then(res => res.json())
    .then(data => {
        let riskLabel = "LOW";

        if (data.risk_score >= 80) riskLabel = "HIGH";
        else if (data.risk_score >= 50) riskLabel = "MEDIUM";

        alert(
            `Transaction Successful ✅\n\n` +
            `Risk Level: ${riskLabel}\n` +
            `Risk Score: ${data.risk_score}`
        );
    })
    .catch(() => alert("Transaction failed"));
}
