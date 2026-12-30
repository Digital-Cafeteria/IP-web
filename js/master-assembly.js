
document.addEventListener("DOMContentLoaded", () => {
    const orderCards = document.querySelectorAll(".assembly-card");

    const counters = {
        active: document.getElementById("active-count"),
        progress: document.getElementById("progress-count"),
        pickup: document.getElementById("pickup-count"),
        completed: document.getElementById("completed-count")
    };

    const stationElements = {
        grill: {
            count: document.getElementById("grill-batch"),
            indicator: document.getElementById("grill-indicator")
        },
        beverage: {
            count: document.getElementById("beverage-batch"),
            indicator: document.getElementById("beverage-indicator")
        },
        cold: {
            count: document.getElementById("cold-batch"),
            indicator: document.getElementById("cold-indicator")
        }
    };

    const totalOrders = document.getElementById("total-orders");

    function getStationRows(card) {
        return card.querySelectorAll(".station-row");
    }

    function updateOrder(card) {
        if (card.dataset.status === "completed") return;

        const rows = getStationRows(card);
        const allReady = [...rows].every(row =>
            row.querySelector(".station-state").textContent.trim() === "Ready"
        );

        const status = card.querySelector(".order-status");
        const message = card.querySelector(".assembly-message");
        const pickupButton = card.querySelector(".pickup-action");

        if (allReady) {
            card.dataset.status = "ready-for-pickup";
            status.textContent = "Ready for Pickup";
            status.className = "order-status status-ready";
            message.textContent = "All stations completed. Order is ready.";
            pickupButton.disabled = false;
        } else {
            card.dataset.status = "in-progress";
            status.textContent = "In Progress";
            status.className = "order-status status-progress";
            message.textContent = "Waiting for remaining stations.";
            pickupButton.disabled = true;
        }

        updateSummary();
        updateStationOverview();
    }

    function updateSummary() {
        let active = 0;
        let progress = 0;
        let pickup = 0;
        let completed = 0;

        orderCards.forEach(card => {
            switch (card.dataset.status) {
                case "completed":
                    completed++;
                    break;
                case "ready-for-pickup":
                    pickup++;
                    active++;
                    break;
                default:
                    progress++;
                    active++;
            }
        });

        counters.active.textContent = active;
        counters.progress.textContent = progress;
        counters.pickup.textContent = pickup;
        counters.completed.textContent = completed;

        totalOrders.textContent = `${orderCards.length} orders displayed`;
    }

    function updateStationOverview() {
        Object.keys(stationElements).forEach(station => {
            let readyCount = 0;
            let totalCount = 0;

            orderCards.forEach(card => {
                if (card.dataset.status === "completed") return;

                card.querySelectorAll(".station-row").forEach(row => {
                    const button = row.querySelector(".station-action");

                    if (button.dataset.station === station) {
                        totalCount++;

                        if (
                            row.querySelector(".station-state")
                                .textContent.trim() === "Ready"
                        ) {
                            readyCount++;
                        }
                    }
                });
            });

            const elements = stationElements[station];

            elements.count.textContent = readyCount;

            if (totalCount > 0 && readyCount === totalCount) {
                elements.indicator.textContent = "All Ready";
                elements.indicator.classList.add("station-complete");
            } else {
                elements.indicator.textContent = "In Progress";
                elements.indicator.classList.remove("station-complete");
            }
        });
    }

    // Mark individual station items as ready.
    document.querySelectorAll(".station-action").forEach(button => {
        button.addEventListener("click", () => {
            const row = button.closest(".station-row");
            const card = button.closest(".assembly-card");

            if (!row || !card || card.dataset.status === "completed") return;

            row.querySelector(".station-state").textContent = "Ready";
            button.textContent = "Completed";
            button.disabled = true;

            updateOrder(card);
        });
    });

    // Send an order to the pickup area only when every station is ready.
    document.querySelectorAll(".pickup-action").forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".assembly-card");

            if (!card || card.dataset.status !== "ready-for-pickup") return;

            card.dataset.status = "completed";

            const status = card.querySelector(".order-status");
            const message = card.querySelector(".assembly-message");

            status.textContent = "Sent to Pickup";
            status.className = "order-status status-completed";

            message.textContent = "Order successfully handed over to pickup.";

            button.textContent = "Sent to Pickup";
            button.disabled = true;

            card.querySelectorAll(".station-action").forEach(stationButton => {
                stationButton.disabled = true;
            });

            updateSummary();
            updateStationOverview();
        });
    });

    // Set initial states for the sample orders.
    orderCards.forEach(card => {
        const allReady = [...getStationRows(card)].every(row =>
            row.querySelector(".station-state").textContent.trim() === "Ready"
        );

        card.dataset.status = allReady ? "ready-for-pickup" : "in-progress";

        if (allReady) {
            const pickupButton = card.querySelector(".pickup-action");
            pickupButton.disabled = false;
        }
    });

    updateSummary();
    updateStationOverview();
});
