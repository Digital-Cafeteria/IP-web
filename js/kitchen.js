
document.addEventListener("DOMContentLoaded", function () {

    const stationButtons = document.querySelectorAll(".station-btn");
    const orderCards = document.querySelectorAll(".order-card");

    const pendingCount = document.getElementById("pending-count");
    const preparingCount = document.getElementById("preparing-count");
    const readyCount = document.getElementById("ready-count");

    const stationTitle = document.getElementById("station-title");
    const orderTotal = document.getElementById("order-total");
    const emptyMessage = document.getElementById("empty-message");

    let currentStation = "grill";

    // FORMAT TIMER
    function formatTime(seconds) {
        const minutes = Math.floor(seconds / 60);
        const remainingSeconds = seconds % 60;

        return String(minutes).padStart(2, "0") + ":" +
               String(remainingSeconds).padStart(2, "0");
    }

    // UPDATE TIMER COLOR
    function updateTimerColor(card) {
        const timer = card.querySelector(".timer");
        const seconds = Number(card.dataset.minutes) * 60;

        timer.classList.remove("green", "yellow", "red");

        if (seconds < 300) {
            timer.classList.add("green");
        } else if (seconds < 600) {
            timer.classList.add("yellow");
        } else {
            timer.classList.add("red");
        }
    }

    // UPDATE SUMMARY COUNTERS
    function updateCounters() {

        let pending = 0;
        let preparing = 0;
        let ready = 0;

        orderCards.forEach(function (card) {

            if (card.dataset.station !== currentStation) {
                return;
            }

            if (card.dataset.status === "pending") {
                pending++;
            }

            if (card.dataset.status === "preparing") {
                preparing++;
            }

            if (card.dataset.status === "ready") {
                ready++;
            }
        });

        pendingCount.textContent = pending;
        preparingCount.textContent = preparing;
        readyCount.textContent = ready;
    }

    // DISPLAY SELECTED STATION
    function showStation(station) {

        currentStation = station;

        stationButtons.forEach(function (button) {

            button.classList.toggle(
                "active",
                button.dataset.station === station
            );
        });

        let visibleOrders = 0;

        orderCards.forEach(function (card) {

            const belongsToStation = card.dataset.station === station;

            card.hidden = !belongsToStation;

            if (belongsToStation) {
                visibleOrders++;
            }
        });

        const stationNames = {
            grill: "Grill",
            beverage: "Beverage",
            cold: "Cold Prep"
        };

        stationTitle.textContent = stationNames[station] + " Station Orders";

        orderTotal.textContent =
            visibleOrders + (visibleOrders === 1 ? " order" : " orders");

        emptyMessage.hidden = visibleOrders !== 0;

        updateCounters();
    }

    // CHANGE ORDER STATUS
    function updateOrderStatus(card, newStatus) {

        card.dataset.status = newStatus;

        const statusLabel = card.querySelector(".status");
        const actionButton = card.querySelector(".order-action");
        const timerText = card.querySelector(".timer");

        card.classList.remove("pending", "preparing", "ready");
        card.classList.add(newStatus);

        statusLabel.className = "status " + newStatus + "-label";

        if (newStatus === "pending") {
            statusLabel.textContent = "Pending";
        }

        if (newStatus === "preparing") {
            statusLabel.textContent = "Preparing";

            actionButton.textContent = "Mark as Ready";
            actionButton.dataset.action = "ready";

            timerText.firstChild.textContent = "Preparing: ";
        }

        if (newStatus === "ready") {
            statusLabel.textContent = "Ready";

            actionButton.remove();

            const completed = document.createElement("span");
            completed.className = "completed-label";
            completed.textContent = "Preparation complete";

            card.appendChild(completed);

            timerText.firstChild.textContent = "Completed: ";
        }

        updateCounters();
    }

    // STATION BUTTON EVENTS
    stationButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            showStation(button.dataset.station);

        });

    });

    // ORDER ACTION BUTTON EVENTS
    orderCards.forEach(function (card) {

        const actionButton = card.querySelector(".order-action");

        if (!actionButton) return;

        actionButton.addEventListener("click", function () {

            const action = actionButton.dataset.action;

            if (action === "start") {
                updateOrderStatus(card, "preparing");
            }

            else if (action === "ready") {
                updateOrderStatus(card, "ready");
            }

        });

    });

    // RUNNING ORDER TIMERS
    orderCards.forEach(function (card) {

        let seconds = Number(card.dataset.minutes) * 60;

        const timerDisplay = card.querySelector(".timer-value");

        timerDisplay.textContent = formatTime(seconds);

        updateTimerColor(card);

        setInterval(function () {

            if (card.dataset.status === "ready") {
                return;
            }

            seconds++;

            card.dataset.minutes = Math.floor(seconds / 60);

            timerDisplay.textContent = formatTime(seconds);

            updateTimerColor(card);

        }, 1000);

    });

    // INITIAL DISPLAY
    showStation("grill");

});
