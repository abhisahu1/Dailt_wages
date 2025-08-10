const scriptURL = "https://script.google.com/macros/s/AKfycbwJuOX-Xat7uVoQpc-q8hmFMyDZu_rsE2EwM31jRC9jAOQrLwj4z-u2AkeQNPyRtIbV/exec";
let currentType = "";

document.getElementById("incomeBtn").addEventListener("click", () => showForm("Income"));
document.getElementById("expenseBtn").addEventListener("click", () => showForm("Expense"));
document.getElementById("backBtn").addEventListener("click", goBack);

function showForm(type) {
    currentType = type;
    document.querySelector(".button-group").classList.add("hidden");
    document.getElementById("dataForm").classList.remove("hidden");
    document.getElementById("formHeading").textContent = `Add ${type}`;
}

function goBack() {
    document.querySelector(".button-group").classList.remove("hidden");
    document.getElementById("dataForm").classList.add("hidden");
}

document.getElementById("dataForm").addEventListener("submit", e => {
    e.preventDefault();
    const amount = document.getElementById("amount").value;
    const notes = document.getElementById("notes").value;

    if (!amount) {
        alert("Please enter amount");
        return;
    }

    fetch(scriptURL, {
        method: "POST",
        body: JSON.stringify({
            type: currentType,
            amount: amount,
            notes: notes
        })
    })
    .then(res => res.json())
    .then(() => {
        alert("✅ Saved Successfully!");
        document.getElementById("amount").value = "";
        document.getElementById("notes").value = "";
        goBack();
        loadEntries();
    })
    .catch(() => alert("❌ Error saving data"));
});

function loadEntries() {
    const list = document.getElementById("entriesList");
    list.innerHTML = `<li class="loading">Loading...</li>`;

    // Google Apps Script must support GET for this to work
    fetch(scriptURL)
    .then(res => res.json())
    .then(data => {
        list.innerHTML = "";
        if (data.length === 0) {
            list.innerHTML = `<li class="loading">No entries today</li>`;
            return;
        }
        data.forEach(row => {
            let li = document.createElement("li");
            li.textContent = `${row.type}: ₹${row.amount} (${row.notes})`;
            li.classList.add(row.type.toLowerCase());
            list.appendChild(li);
        });
    })
    .catch(() => {
        list.innerHTML = `<li class="loading">❌ Failed to load entries</li>`;
    });
}

// Load today's entries on start
loadEntries();

//------------------------------------------------//

