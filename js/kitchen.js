document.addEventListener("DOMContentLoaded", function () {
    const store = window.CafeteriaOrders;
    const stations = store.getStations();

    const stationButtons = document.querySelectorAll(".station-btn");
    const ordersContainer = document.getElementById("orders-container");

    const pendingCount = document.getElementById("pending-count");
    const preparingCount = document.getElementById("preparing-count");
    const readyCount = document.getElementById("ready-count");

    const stationTitle = document.getElementById("station-title");
    const orderTotal = document.getElementById("order-total");
    const emptyMessage = document.getElementById("empty-message");

    let currentStation = "grill";

    function formatTime(seconds) {
        const safe = Math.max(0, Math.floor(seconds));
        const minutes = Math.floor(safe / 60);
        const remainingSeconds = safe % 60;

        return String(minutes).padStart(2, "0") + ":" +
               String(remainingSeconds).padStart(2, "0");
    }

    function elapsedSeconds(order, station) {
        const started = (order.stationStartedAt && order.stationStartedAt[station]) || order.createdAt;
        return Math.max(0, Math.floor((Date.now() - started) / 1000));
    }

    function updateTimerColor(timer, seconds) {
        timer.classList.remove("green", "yellow", "red");

        if (seconds < 300) {
            timer.classList.add("green");
        } else if (seconds < 600) {
            timer.classList.add("yellow");
        } else {
            timer.classList.add("red");
        }
    }

    function refreshTimers() {
        ordersContainer.querySelectorAll(".order-card").forEach(function (card) {
            const status = card.dataset.status;
            const timer = card.querySelector(".timer");
            const value = card.querySelector(".timer-value");
            if (!timer || !value) return;

            const order = store.getOrder(card.dataset.orderId);
            if (!order) return;

            const seconds = elapsedSeconds(order, card.dataset.station);
            value.textContent = formatTime(seconds);
            updateTimerColor(timer, seconds);

            if (status === "ready") {
                timer.classList.remove("green", "yellow", "red");
            }
        });
    }

    function buildOrderCard(order, station) {
        const status = order.stationStatus[station] || "pending";
        const card = document.createElement("article");
        card.className = "order-card " + status;
        card.dataset.orderId = order.id;
        card.dataset.station = station;
        card.dataset.status = status;

        const header = document.createElement("div");
        header.className = "order-header";

        const title = document.createElement("h3");
        title.textContent = "Order #" + order.id;

        const label = document.createElement("span");
        label.className = "status " + status + "-label";
        label.textContent = status.charAt(0).toUpperCase() + status.slice(1);

        header.appendChild(title);
        header.appendChild(label);
        card.appendChild(header);

        const time = document.createElement("p");
        time.className = "order-time";
        let timeText = "Received: " + new Date(order.createdAt).toLocaleTimeString([], {
            hour: "numeric",
            minute: "2-digit"
        });
        timeText += " · " + stations[station].title;
        if (order.serviceType === "dine-in" && order.table) {
            timeText += " · Table " + order.table;
        }
        time.textContent = timeText;
        card.appendChild(time);

        const items = document.createElement("div");
        items.className = "order-items";
        order.items.filter(function (line) {
            return line.station === station;
        }).forEach(function (line) {
            const lineEl = document.createElement("p");
            const qty = document.createElement("strong");
            qty.textContent = line.qty + "x";
            lineEl.appendChild(qty);
            lineEl.appendChild(document.createTextNode(" " + line.name));
            items.appendChild(lineEl);
        });
        card.appendChild(items);

        const timer = document.createElement("p");
        timer.className = "timer";
        const timerPrefix = status === "ready"
            ? "Completed: "
            : (status === "preparing" ? "Preparing: " : "Waiting: ");
        timer.appendChild(document.createTextNode(timerPrefix));
        const timerValue = document.createElement("span");
        timerValue.className = "timer-value";
        timerValue.textContent = formatTime(elapsedSeconds(order, station));
        timer.appendChild(timerValue);
        card.appendChild(timer);

        if (status === "ready") {
            const completed = document.createElement("span");
            completed.className = "completed-label";
            completed.textContent = "Preparation complete";
            card.appendChild(completed);
        } else {
            const action = document.createElement("button");
            action.className = "btn order-action";
            action.type = "button";
            action.dataset.action = status === "pending" ? "start" : "ready";
            action.textContent = status === "pending" ? "Start Preparing" : "Mark as Ready";
            card.appendChild(action);
        }

        return card;
    }

    function render() {
        const orders = store.getOrders().filter(function (order) {
            return order.status !== "completed" && order.stations.indexOf(currentStation) !== -1;
        }).sort(function (a, b) {
            return a.createdAt - b.createdAt;
        });

        let pending = 0;
        let preparing = 0;
        let ready = 0;

        orders.forEach(function (order) {
            const status = order.stationStatus[currentStation];
            if (status === "pending") pending++;
            if (status === "preparing") preparing++;
            if (status === "ready") ready++;
        });

        pendingCount.textContent = pending;
        preparingCount.textContent = preparing;
        readyCount.textContent = ready;

        stationButtons.forEach(function (button) {
            button.classList.toggle("active", button.dataset.station === currentStation);
        });

        stationTitle.textContent = stations[currentStation].title + " Orders";
        orderTotal.textContent = orders.length + (orders.length === 1 ? " order" : " orders");
        emptyMessage.hidden = orders.length !== 0;

        ordersContainer.innerHTML = "";
        orders.forEach(function (order) {
            ordersContainer.appendChild(buildOrderCard(order, currentStation));
        });

        refreshTimers();
    }

    stationButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            currentStation = button.dataset.station;
            render();
        });
    });

    ordersContainer.addEventListener("click", function (event) {
        const actionButton = event.target.closest(".order-action");
        if (!actionButton) return;

        const card = actionButton.closest(".order-card");
        if (!card) return;

        const action = actionButton.dataset.action;

        if (action === "start") {
            store.setStationStatus(card.dataset.orderId, card.dataset.station, "preparing");
        } else if (action === "ready") {
            store.setStationStatus(card.dataset.orderId, card.dataset.station, "ready");
        }
    });

    store.subscribe("orders", render);
    render();
    setInterval(refreshTimers, 1000);
});
