// HOME PAGE BUTTON
const welcomeBtn = document.getElementById("welcomeBtn");

if (welcomeBtn) {
    welcomeBtn.addEventListener("click", () => {
        alert("Welcome to Campus Life!");
    });
}

// EVENTS PAGE (API PLACEHOLDER)
const loadEvents = document.getElementById("loadEvents");

if (loadEvents) {
    loadEvents.addEventListener("click", () => {
        const eventsList = document.getElementById("eventsList");

        // Fake API data (placeholder)
        const events = ["Basketball Game", "Study Group", "Club Meeting"];

        eventsList.innerHTML = "";

        events.forEach(event => {
            const li = document.createElement("li");
            li.textContent = event;
            eventsList.appendChild(li);
        });
    });
}

// DINING SEARCH
const foodSearch = document.getElementById("foodSearch");

if (foodSearch) {
    foodSearch.addEventListener("input", () => {
        const result = document.getElementById("foodResult");
        result.textContent = "You searched for: " + foodSearch.value;
    });
}