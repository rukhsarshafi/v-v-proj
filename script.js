// ---------- USERS & SESSION ----------
let users = JSON.parse(localStorage.getItem("users")) || [];

// Protect auction page
if (window.location.pathname.includes("index.html")) {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
        alert("Please login first!");
        window.location.href = "login.html";
    }
}

// ---------- LOGIN & REGISTRATION ----------
function registerUser() {
    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (!username || !email || !password) {
        message.innerText = "Please fill all fields!";
        return;
    }

    if (users.some(u => u.email === email)) {
        message.innerText = "Email already registered!";
        return;
    }

    users.push({ username, email, password });
    localStorage.setItem("users", JSON.stringify(users));

    message.style.color = "green";
    message.innerText = "✅ Registration successful! Redirecting...";
    setTimeout(() => { window.location.href = "login.html"; }, 1500);
}

function loginUser() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;
    const message = document.getElementById("message");

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        localStorage.setItem("loggedInUser", JSON.stringify(user));
        message.style.color = "green";
        message.innerText = "✅ Login successful! Redirecting...";
        setTimeout(() => { window.location.href = "index.html"; }, 1000);
    } else {
        message.style.color = "red";
        message.innerText = "❌ Invalid email or password!";
    }
}

function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "login.html";
}

// ---------- AUCTION LOGIC ----------
let auction = JSON.parse(localStorage.getItem("auction")) || null;

// Display auction on page load
if (auction && window.location.pathname.includes("index.html")) {
    displayAuction();
}

function createAuction() {
    const item = document.getElementById("itemName").value;
    const price = parseInt(document.getElementById("startPrice").value);

    if (!item || !price) {
        alert("Please fill all fields");
        return;
    }

    auction = { itemName: item, currentBid: price };
    localStorage.setItem("auction", JSON.stringify(auction));
    displayAuction();
}

function displayAuction() {
    document.getElementById("displayItem").innerText = auction.itemName;
    document.getElementById("displayBid").innerText = auction.currentBid;
}

function placeBid() {
    const bid = parseInt(document.getElementById("bidAmount").value);
    const message = document.getElementById("message");

    if (!auction) {
        alert("No auction available");
        return;
    }

    if (bid > auction.currentBid) {
        auction.currentBid = bid;
        localStorage.setItem("auction", JSON.stringify(auction));
        displayAuction();
        message.style.color = "green";
        message.innerText = "✅ Bid accepted!";
    } else {
        message.style.color = "red";
        message.innerText = "❌ Bid must be higher!";
    }
}
