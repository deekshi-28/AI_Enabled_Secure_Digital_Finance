fetch("http://127.0.0.1:5000/admin/stats")
.then(r => r.json())
.then(d => {
    document.getElementById("users").innerText = d.total_users;
    document.getElementById("frauds").innerText = d.total_frauds;
});

fetch("http://127.0.0.1:5000/admin/fraud-alerts")
.then(r => r.json())
.then(data => {

    let high = 0, medium = 0, low = 0;
    let timeMap = {};
    const list = document.getElementById("fraudList");
    list.innerHTML = "";

    data.forEach(a => {
        if (a.risk_score >= 80) high++;
        else if (a.risk_score >= 50) medium++;
        else low++;

        const time = a.alert_time.split(" ")[1];
        timeMap[time] = (timeMap[time] || 0) + 1;

        const li = document.createElement("li");
        li.innerText = `User ${a.user_id} – ${a.alert_type} – Risk ${a.risk_score}`;
        list.appendChild(li);
    });

    new Chart(document.getElementById("riskChart"), {
        type: "pie",
        data: {
            labels: ["High", "Medium", "Low"],
            datasets: [{
                data: [high, medium, low],
                backgroundColor: ["red", "orange", "green"]
            }]
        }
    });

    new Chart(document.getElementById("trendChart"), {
        type: "line",
        data: {
            labels: Object.keys(timeMap),
            datasets: [{
                label: "Fraud Events",
                data: Object.values(timeMap),
                borderColor: "#667eea",
                fill: true
            }]
        }
    });
});
