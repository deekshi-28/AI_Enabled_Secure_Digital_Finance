const userId = localStorage.getItem("user_id") || 1;

fetch(`http://127.0.0.1:5000/transactions/${userId}`)
.then(r => r.json())
.then(data => {
    const table = document.getElementById("historyTable");
    table.innerHTML = "";

    data.forEach(t => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>₹ ${t.amount}</td>
            <td>${t.txn_type}</td>
            <td>${t.txn_time}</td>
        `;
        table.appendChild(row);
    });
});
