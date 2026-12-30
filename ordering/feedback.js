document.addEventListener("DOMContentLoaded", function () {
    const store = window.CafeteriaOrders;
    const form = document.getElementById("feedback-form");
    const orderSelect = document.getElementById("feedback-order");
    const commentInput = document.getElementById("feedback-comment");
    const statusMessage = document.getElementById("feedback-status");
    const feedbackList = document.getElementById("feedback-list");
    const requestedId = new URLSearchParams(window.location.search).get("order");

    function getSession() {
        try {
            const raw = sessionStorage.getItem("cafeteriaSession") || localStorage.getItem("cafeteriaSession");
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    function populateOrders() {
        const session = getSession();
        const orders = store.getOrders().filter(function (order) {
            if (order.demo) return false;
            if (!session || !session.email || !order.customer) return true;
            return order.customer.email.toLowerCase() === session.email.toLowerCase();
        }).reverse();

        orderSelect.innerHTML = "";
        const general = document.createElement("option");
        general.value = "";
        general.textContent = "General feedback";
        orderSelect.appendChild(general);

        orders.forEach(function (order) {
            const option = document.createElement("option");
            option.value = order.id;
            option.textContent = "Order #" + order.id + " — " +
                new Date(order.createdAt).toLocaleDateString();
            orderSelect.appendChild(option);
        });

        if (requestedId) {
            orderSelect.value = requestedId;
        }
    }

    function renderFeedback() {
        const items = store.getFeedback().slice().reverse();
        feedbackList.innerHTML = "";

        items.forEach(function (entry) {
            const card = document.createElement("article");
            card.className = "feedback-card";

            const stars = document.createElement("p");
            stars.className = "feedback-stars";
            stars.textContent = "★".repeat(entry.rating) + "☆".repeat(5 - entry.rating);

            const comment = document.createElement("p");
            comment.textContent = entry.comment;

            const meta = document.createElement("small");
            meta.textContent = (entry.customer || "Customer") +
                (entry.orderId ? " · Order #" + entry.orderId : "") +
                " · " + entry.date;

            card.appendChild(stars);
            card.appendChild(comment);
            card.appendChild(meta);
            feedbackList.appendChild(card);
        });
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const session = getSession();
        const rating = form.querySelector('input[name="rating"]:checked');

        store.addFeedback({
            orderId: orderSelect.value,
            customer: session && session.name ? session.name : "Guest",
            rating: rating ? Number(rating.value) : 0,
            comment: commentInput.value.trim()
        });

        statusMessage.textContent = "Thank you! Your feedback has been submitted.";
        statusMessage.hidden = false;
        form.reset();
        populateOrders();
    });

    store.subscribe("feedback", renderFeedback);
    populateOrders();
    renderFeedback();
});
