// Load admin stats
fetch("http://127.0.0.1:5000/admin/stats")
.then(r => r.json())
.then(d => {
    document.getElementById("users").innerText = d.total_users;
    document.getElementById("frauds").innerText = d.total_frauds;
    document.getElementById("maxTxn").innerText = "₹ " + d.highest_txn;
});

// Load fraud alerts ONCE
fetch("http://127.0.0.1:5000/admin/fraud-alerts")
.then(r => r.json())
.then(data => {

    let high = 0, medium = 0, low = 0;
    let timeMap = {};
    const list = document.getElementById("fraudList");
    list.innerHTML = "";

    data.forEach(a => {
        // Risk bucket
        if (a.risk_score >= 80) high++;
        else if (a.risk_score >= 50) medium++;
        else low++;

        // Timeline
        const time = a.alert_time.split(" ")[1];
        timeMap[time] = (timeMap[time] || 0) + 1;

        // Log list
        const li = document.createElement("li");
        li.innerText = `User ${a.user_id} – ${a.alert_type} – Risk ${a.risk_score}`;
        list.appendChild(li);
    });

    // Pie Chart
    new Chart(document.getElementById("riskChart"), {
        type: "pie",
        data: {
            labels: ["High Risk", "Medium Risk", "Low Risk"],
            datasets: [{
                data: [high, medium, low],
                backgroundColor: ["red", "orange", "green"]
            }]
        }
    });

    // Line Chart
    new Chart(document.getElementById("trendChart"), {
        type: "line",
        data: {
            labels: Object.keys(timeMap),
            datasets: [{
                label: "Fraud Events",
                data: Object.values(timeMap),
                borderColor: "#667eea",
                backgroundColor: "rgba(102,126,234,0.2)",
                fill: true,
                tension: 0.3
            }]
        }
    });

});
