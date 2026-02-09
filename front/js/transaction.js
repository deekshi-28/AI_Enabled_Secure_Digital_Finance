function sendTransaction() {
    fetch("http://127.0.0.1:5000/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            user_id: localStorage.getItem("user_id"),
            amount: amount.value,
            txn_type: type.value
        })
    })
    .then(res => res.json())
    .then(data => {

        let riskScore = 0;

        // CASE 1: backend returns OBJECT
        if (typeof data === "object" && data.risk_score !== undefined) {
            riskScore = data.risk_score;
        }

        // CASE 2: backend returns STRING
        if (typeof data === "string") {
            const match = data.match(/Risk Score:\s*(\d+)/);
            if (match) riskScore = parseInt(match[1]);
        }

        let riskLevel = "LOW";
        if (riskScore >= 80) riskLevel = "HIGH";
        else if (riskScore >= 50) riskLevel = "MEDIUM";

        alert(
            `Transaction Successful ✅\n\n` +
            `Risk Level: ${riskLevel}\n` +
            `Risk Score: ${riskScore}`
        );
    })
    .catch(() => alert("Transaction Failed ❌"));
}
