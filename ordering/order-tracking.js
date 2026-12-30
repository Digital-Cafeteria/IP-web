document.addEventListener("DOMContentLoaded", function () {
    const store = window.CafeteriaOrders;
    const ordersList = document.getElementById("orders-list");
    const message = document.getElementById("tracking-message");
    const stations = store.getStations();
    const requestedId = new URLSearchParams(window.location.search).get("order");

    const STEPS = [
        { key: "pending", label: "Pending" },
        { key: "preparing", label: "Preparing" },
        { key: "ready-for-pickup", label: "Ready for Pickup" },
        { key: "completed", label: "Sent to Pickup" }
    ];

    const STATUS_LABELS = {
        pending: "Pending",
        preparing: "Preparing",
        "ready-for-pickup": "Ready for Pickup",
        completed: "Sent to Pickup"
    };

    function getSession() {
        try {
            const raw = sessionStorage.getItem("cafeteriaSession") || localStorage.getItem("cafeteriaSession");
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function buildProgress(orderStatus) {
        const activeIndex = Math.max(0, STEPS.findIndex(function (step) {
            return step.key === orderStatus;
        }));

        const wrapper = document.createElement("ol");
        wrapper.className = "progress-steps";

        STEPS.forEach(function (step, index) {
            const li = document.createElement("li");
            li.className = "progress-step";
            if (index < activeIndex) li.classList.add("done");
            if (index === activeIndex) li.classList.add("active");

            const dot = document.createElement("span");
            dot.className = "step-dot";
            dot.textContent = index < activeIndex ? "✓" : String(index + 1);

            const label = document.createElement("span");
            label.textContent = step.label;

            li.appendChild(dot);
            li.appendChild(label);
            wrapper.appendChild(li);
        });

        return wrapper;
    }

    function buildOrderCard(order, isSample) {
        const card = document.createElement("article");
        card.className = "card status-order-card";
        if (isSample) card.classList.add("sample-order");

        const header = document.createElement("div");
        header.className = "status-order-header";

        const title = document.createElement("h2");
        title.textContent = "Order #" + order.id + (isSample ? " (Sample)" : "");

        const badge = document.createElement("span");
        badge.className = "order-status status-" + order.status;
        badge.textContent = STATUS_LABELS[order.status] || order.status;

        header.appendChild(title);
        header.appendChild(badge);
        card.appendChild(header);

        card.appendChild(buildProgress(order.status));

        const meta = document.createElement("p");
        meta.className = "status-order-meta";
        meta.textContent = new Date(order.createdAt).toLocaleString();
        if (order.serviceType === "dine-in" && order.table) {
            meta.textContent += " · Dine-in, Table " + order.table;
        } else if (order.serviceType === "delivery") {
            meta.textContent += " · Delivery" + (order.address ? " to " + order.address : "");
        } else {
            meta.textContent += " · Takeaway";
        }
        card.appendChild(meta);

        const items = document.createElement("ul");
        items.className = "status-order-items";
        order.items.forEach(function (line) {
            const li = document.createElement("li");
            li.textContent = line.qty + "x " + line.name + " — " + (line.qty * line.priceValue) + " ETB";
            items.appendChild(li);
        });
        card.appendChild(items);

        const total = order.items.reduce(function (sum, line) {
            return sum + line.qty * line.priceValue;
        }, 0);

        const totalEl = document.createElement("p");
        totalEl.className = "status-order-total";
        totalEl.textContent = "Total: " + total + " ETB";
        card.appendChild(totalEl);

        const stationList = document.createElement("div");
        stationList.className = "status-stations";
        order.stations.forEach(function (station) {
            const chip = document.createElement("span");
            chip.className = "status-chip status-chip-" + order.stationStatus[station];
            chip.textContent = (stations[station] ? stations[station].label : station) +
                ": " + order.stationStatus[station];
            stationList.appendChild(chip);
        });
        card.appendChild(stationList);

        const actions = document.createElement("div");
        actions.className = "confirmation-actions";
        const feedbackLink = document.createElement("a");
        feedbackLink.className = "btn btn-outline";
        feedbackLink.href = "feedback.html?order=" + encodeURIComponent(order.id);
        feedbackLink.textContent = "Leave Feedback";
        actions.appendChild(feedbackLink);
        card.appendChild(actions);

        return card;
    }

    function render() {
        const session = getSession();
        const allOrders = store.getOrders();
        ordersList.innerHTML = "";

        let orders = [];
        if (requestedId) {
            const found = allOrders.find(function (o) { return String(o.id) === String(requestedId); });
            if (found) orders = [found];
        } else if (session && session.email) {
            orders = allOrders.filter(function (order) {
                return !order.demo && order.customer &&
                    order.customer.email &&
                    order.customer.email.toLowerCase() === session.email.toLowerCase();
            });
        }

        if (!orders.length) {
            if (requestedId) {
                message.textContent = "Order #" + requestedId + " was not found.";
            } else if (!session) {
                message.textContent = "Log in to track your orders, or view the sample status below.";
            } else {
                message.textContent = "You have no orders yet. Browse the menu to place one, or view the sample status below.";
            }
            message.hidden = false;
            orders = allOrders.slice(0, 1);
        } else {
            message.hidden = true;
        }

        orders.slice().reverse().forEach(function (order) {
            ordersList.appendChild(buildOrderCard(order, Boolean(order.demo)));
        });
    }

    store.subscribe("orders", render);
    render();
});
