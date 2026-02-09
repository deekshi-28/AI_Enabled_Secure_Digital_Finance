const userId = localStorage.getItem("user_id");

fetch(`http://127.0.0.1:5000/balance/${userId}`)
.then(res => res.json())
.then(data => {
    document.getElementById("balance").innerText = "₹ " + data.balance;
});
