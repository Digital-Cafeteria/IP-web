document.addEventListener("DOMContentLoaded", function () {
    const store = window.CafeteriaOrders;
    const noOrder = document.getElementById("no-order");
    const card = document.getElementById("confirmation-card");
    const reference = document.getElementById("confirmation-reference");
    const details = document.getElementById("confirmation-details");
    const trackLink = document.getElementById("track-link");
    const feedbackLink = document.getElementById("feedback-link");

    const requestedId = new URLSearchParams(window.location.search).get("order");
    const order = requestedId ? store.getOrder(requestedId) : store.getLastOrder();

    if (!order) {
        card.hidden = true;
        noOrder.hidden = false;
        return;
    }

    noOrder.hidden = true;
    card.hidden = false;
    reference.textContent = "#" + order.id;
    trackLink.href = "order-tracking.html?order=" + encodeURIComponent(order.id);
    feedbackLink.href = "feedback.html?order=" + encodeURIComponent(order.id);

    const total = order.items.reduce(function (sum, line) {
        return sum + line.qty * line.priceValue;
    }, 0);

    const rows = [
        ["Service", order.serviceType === "dine-in"
            ? "Dine-in" + (order.table ? " · Table " + order.table : "")
            : (order.serviceType === "delivery" ? "Delivery" : "Takeaway")]
    ];

    if (order.address) rows.push(["Address", order.address]);
    if (order.customer && order.customer.name) rows.push(["Customer", order.customer.name]);
    rows.push(["Items", order.items.map(function (line) {
        return line.qty + "x " + line.name;
    }).join(", ")]);
    rows.push(["Total", total + " ETB"]);

    details.innerHTML = "";
    rows.forEach(function (row) {
        const div = document.createElement("div");
        const dt = document.createElement("dt");
        dt.textContent = row[0];
        const dd = document.createElement("dd");
        dd.textContent = row[1];
        div.appendChild(dt);
        div.appendChild(dd);
        details.appendChild(div);
    });
});
