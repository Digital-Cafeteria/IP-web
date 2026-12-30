document.addEventListener("DOMContentLoaded", function () {
    const store = window.CafeteriaOrders;
    const stations = store.getStations();

    const ordersGrid = document.getElementById("assembly-orders");
    const noOrders = document.getElementById("no-orders");
    const totalOrders = document.getElementById("total-orders");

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

    function summarizeItems(order) {
        return order.items.map(function (line) {
            return line.qty + "x " + line.name;
        }).join(", ");
    }

    function orderMeta(order) {
        const parts = [];
        if (order.serviceType === "dine-in" && order.table) {
            parts.push("Table " + order.table);
        } else if (order.serviceType === "delivery") {
            parts.push("Delivery");
        } else {
            parts.push("Takeaway");
        }
        if (order.customer && order.customer.name) {
            parts.push(order.customer.name);
        }
        return parts.join(" · ");
    }

    function statusClass(status) {
        if (status === "completed") return "status-completed";
        if (status === "ready-for-pickup") return "status-ready";
        return "status-progress";
    }

    function statusLabel(status) {
        if (status === "completed") return "Sent to Pickup";
        if (status === "ready-for-pickup") return "Ready for Pickup";
        return "In Progress";
    }

    function buildAssemblyCard(order) {
        const card = document.createElement("article");
        card.className = "assembly-card";
        card.dataset.orderId = order.id;
        card.dataset.status = order.status;

        const header = document.createElement("div");
        header.className = "order-header";

        const info = document.createElement("div");
        const number = document.createElement("span");
        number.className = "order-number";
        number.textContent = "ORDER #" + order.id;

        const title = document.createElement("h3");
        title.textContent = summarizeItems(order);

        const meta = document.createElement("p");
        meta.textContent = orderMeta(order);

        info.appendChild(number);
        info.appendChild(title);
        info.appendChild(meta);

        const status = document.createElement("span");
        status.className = "order-status " + statusClass(order.status);
        status.textContent = statusLabel(order.status);

        header.appendChild(info);
        header.appendChild(status);
        card.appendChild(header);

        const checklist = document.createElement("div");
        checklist.className = "station-checklist";

        order.stations.forEach(function (station) {
            const state = order.stationStatus[station] || "pending";
            const row = document.createElement("div");
            row.className = "station-row";

            const name = document.createElement("span");
            name.textContent = stations[station].title;

            const stateEl = document.createElement("span");
            stateEl.className = "station-state " + state;
            stateEl.textContent = state === "ready" ? "Ready" : "Pending";

            const action = document.createElement("button");
            action.className = "station-action";
            action.type = "button";
            action.dataset.station = station;
            action.textContent = state === "ready" ? "Completed" : "Mark Ready";
            action.disabled = state === "ready" || order.status === "completed";

            row.appendChild(name);
            row.appendChild(stateEl);
            row.appendChild(action);
            checklist.appendChild(row);
        });

        card.appendChild(checklist);

        const footer = document.createElement("div");
        footer.className = "assembly-footer";

        const message = document.createElement("p");
        message.className = "assembly-message";
        if (order.status === "completed") {
            message.textContent = "Order successfully handed over to pickup.";
        } else if (order.status === "ready-for-pickup") {
            message.textContent = "All stations completed. Order is ready.";
        } else {
            const waiting = order.stations
                .filter(function (station) { return order.stationStatus[station] !== "ready"; })
                .map(function (station) { return stations[station].title; });
            message.textContent = "Waiting for " + waiting.join(" and ") + ".";
        }

        const pickupButton = document.createElement("button");
        pickupButton.className = "pickup-action";
        pickupButton.type = "button";
        pickupButton.textContent = order.status === "completed" ? "Sent to Pickup" : "Send to Pickup";
        pickupButton.disabled = order.status !== "ready-for-pickup";

        footer.appendChild(message);
        footer.appendChild(pickupButton);
        card.appendChild(footer);

        return card;
    }

    function updateSummary(orders) {
        let active = 0;
        let progress = 0;
        let pickup = 0;
        let completed = 0;

        orders.forEach(function (order) {
            if (order.status === "completed") {
                completed++;
                return;
            }

            active++;
            if (order.status === "ready-for-pickup") {
                pickup++;
            } else {
                progress++;
            }
        });

        counters.active.textContent = active;
        counters.progress.textContent = progress;
        counters.pickup.textContent = pickup;
        counters.completed.textContent = completed;

        totalOrders.textContent = orders.length + (orders.length === 1 ? " order displayed" : " orders displayed");
    }

    function updateStationOverview(orders) {
        Object.keys(stationElements).forEach(function (station) {
            let readyCount = 0;
            let totalCount = 0;

            orders.forEach(function (order) {
                if (order.status === "completed" || order.stations.indexOf(station) === -1) return;

                totalCount++;
                if (order.stationStatus[station] === "ready") readyCount++;
            });

            const elements = stationElements[station];
            elements.count.textContent = readyCount;

            if (totalCount > 0 && readyCount === totalCount) {
                elements.indicator.textContent = "All Ready";
                elements.indicator.classList.add("station-complete");
            } else {
                elements.indicator.textContent = totalCount > 0 ? "In Progress" : "Waiting";
                elements.indicator.classList.remove("station-complete");
            }
        });
    }

    function render() {
        const orders = store.getOrders().slice().sort(function (a, b) {
            return a.createdAt - b.createdAt;
        });

        ordersGrid.innerHTML = "";
        orders.forEach(function (order) {
            ordersGrid.appendChild(buildAssemblyCard(order));
        });

        noOrders.hidden = orders.length > 0;
        updateSummary(orders);
        updateStationOverview(orders);
    }

    ordersGrid.addEventListener("click", function (event) {
        const stationButton = event.target.closest(".station-action");
        if (stationButton) {
            const card = stationButton.closest(".assembly-card");
            if (card && card.dataset.status !== "completed") {
                store.setStationStatus(card.dataset.orderId, stationButton.dataset.station, "ready");
            }
            return;
        }

        const pickupButton = event.target.closest(".pickup-action");
        if (pickupButton) {
            const card = pickupButton.closest(".assembly-card");
            if (card && card.dataset.status === "ready-for-pickup") {
                store.sendToPickup(card.dataset.orderId);
            }
        }
    });

    store.subscribe("orders", render);
    render();
});
