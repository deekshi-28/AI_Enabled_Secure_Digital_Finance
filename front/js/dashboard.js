const userId = localStorage.getItem("user_id") || 1;

// Load Balance
fetch(`http://127.0.0.1:5000/balance/${userId}`)
.then(r => r.json())
.then(d => {
    document.getElementById("balance").innerText = "₹ " + d.balance;
});

// Load Fraud Alerts
fetch("http://127.0.0.1:5000/admin/fraud-alerts")
.then(r => r.json())
.then(alerts => {
    const userAlerts = alerts.filter(a => a.user_id == userId);
    const timeline = document.getElementById("timeline");
    timeline.innerHTML = "";

    if (userAlerts.length === 0) {
        document.getElementById("riskText").innerText = "LOW RISK";
        document.getElementById("riskLevel").style.width = "20%";
        document.getElementById("riskLevel").style.background = "green";
        timeline.innerHTML = "<li>No fraud detected</li>";
        return;
    }

    const latest = userAlerts[0];
    document.getElementById("riskText").innerText = "HIGH RISK";
    document.getElementById("riskLevel").style.width = latest.risk_score + "%";
    document.getElementById("riskLevel").style.background = "red";

    userAlerts.forEach(a => {
        const li = document.createElement("li");
        li.innerText = `${a.alert_time} – ${a.alert_type} (Risk ${a.risk_score})`;
        timeline.appendChild(li);
    });
});
