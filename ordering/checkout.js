document.addEventListener("DOMContentLoaded", function () {
    const store = window.CafeteriaOrders;
    const emptyMessage = document.getElementById("checkout-empty");
    const content = document.getElementById("checkout-content");
    const checkoutForm = document.getElementById("checkout-form");
    const checkoutItems = document.getElementById("checkout-items");
    const checkoutCount = document.getElementById("checkout-count");
    const checkoutTotal = document.getElementById("checkout-total");
    const checkoutError = document.getElementById("checkout-error");
    const tableGroup = document.getElementById("table-group");
    const tableNumber = document.getElementById("table-number");
    const addressGroup = document.getElementById("address-group");
    const deliveryAddress = document.getElementById("delivery-address");
    const customerName = document.getElementById("customer-name");
    const customerEmail = document.getElementById("customer-email");
    let submitting = false;

    function getSession() {
        try {
            const raw = sessionStorage.getItem("cafeteriaSession") || localStorage.getItem("cafeteriaSession");
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function showError(message) {
        checkoutError.textContent = message || "";
        checkoutError.hidden = !message;
    }

    function syncServiceFields() {
        const selected = checkoutForm.querySelector('input[name="serviceType"]:checked');
        const serviceType = selected ? selected.value : "takeaway";

        tableGroup.hidden = serviceType !== "dine-in";
        addressGroup.hidden = serviceType !== "delivery";
        tableNumber.required = serviceType === "dine-in";
        deliveryAddress.required = serviceType === "delivery";
    }

    function renderSummary() {
        const summary = store.getCartSummary();
        emptyMessage.hidden = summary.lines.length > 0;
        content.hidden = summary.lines.length === 0;

        checkoutItems.innerHTML = "";
        summary.lines.forEach(function (line) {
            const li = document.createElement("li");
            li.textContent = line.qty + "x " + line.name + " — " + line.lineTotal + " ETB";
            checkoutItems.appendChild(li);
        });

        checkoutCount.textContent = String(summary.count);
        checkoutTotal.textContent = summary.total + " ETB";
    }

    const session = getSession();
    if (session) {
        customerName.value = session.name || "";
        customerEmail.value = session.email || "";
    }

    checkoutForm.querySelectorAll('input[name="serviceType"]').forEach(function (radio) {
        radio.addEventListener("change", syncServiceFields);
    });

    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();
        showError("");

        if (!store.getCartSummary().lines.length) {
            showError("Your cart is empty.");
            return;
        }

        if (!checkoutForm.reportValidity()) return;

        const selected = checkoutForm.querySelector('input[name="serviceType"]:checked');
        const serviceType = selected ? selected.value : "takeaway";

        submitting = true;
        const order = store.placeOrder({
            customer: {
                name: customerName.value.trim(),
                email: customerEmail.value.trim(),
                userid: session ? (session.userid || "") : ""
            },
            serviceType: serviceType,
            table: serviceType === "dine-in" ? tableNumber.value.trim() : "",
            address: serviceType === "delivery" ? deliveryAddress.value.trim() : ""
        });

        if (!order) {
            showError("Unable to place your order.");
            return;
        }

        window.location.href = "order-confirmation.html?order=" + encodeURIComponent(order.id);
    });

    store.subscribe("cart", function () {
        if (submitting) return;
        renderSummary();
        if (!store.getCartSummary().lines.length) {
            window.location.href = "cart.html";
        }
    });

    renderSummary();
    syncServiceFields();
});
