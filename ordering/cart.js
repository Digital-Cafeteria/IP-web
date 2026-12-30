document.addEventListener("DOMContentLoaded", function () {
    const store = window.CafeteriaOrders;
    const cartEmpty = document.getElementById("cart-empty");
    const cartContent = document.getElementById("cart-content");
    const cartItems = document.getElementById("cart-items");
    const summaryCount = document.getElementById("summary-count");
    const summarySubtotal = document.getElementById("summary-subtotal");
    const summaryTotal = document.getElementById("summary-total");
    const proceedButton = document.getElementById("proceed-checkout");

    function renderCart() {
        const summary = store.getCartSummary();
        cartItems.innerHTML = "";

        cartEmpty.hidden = summary.lines.length > 0;
        cartContent.hidden = summary.lines.length === 0;
        proceedButton.hidden = summary.lines.length === 0;

        summary.lines.forEach(function (line) {
            const row = document.createElement("div");
            row.className = "cart-row";

            const info = document.createElement("div");
            info.className = "cart-item-info";

            const name = document.createElement("strong");
            name.textContent = line.name;

            const meta = document.createElement("small");
            meta.textContent = line.price + " each · " +
                (store.getStations()[line.station] ? store.getStations()[line.station].title : line.station);

            info.appendChild(name);
            info.appendChild(meta);

            const controls = document.createElement("div");
            controls.className = "cart-controls";

            const decrease = document.createElement("button");
            decrease.type = "button";
            decrease.className = "qty-btn";
            decrease.textContent = "−";
            decrease.setAttribute("aria-label", "Decrease " + line.name);
            decrease.addEventListener("click", function () {
                store.setCartQty(line.id, line.qty - 1);
            });

            const qty = document.createElement("span");
            qty.className = "qty-value";
            qty.textContent = String(line.qty);

            const increase = document.createElement("button");
            increase.type = "button";
            increase.className = "qty-btn";
            increase.textContent = "+";
            increase.setAttribute("aria-label", "Increase " + line.name);
            increase.addEventListener("click", function () {
                store.setCartQty(line.id, line.qty + 1);
            });

            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "remove-btn";
            remove.textContent = "Remove";
            remove.addEventListener("click", function () {
                store.removeFromCart(line.id);
            });

            const lineTotal = document.createElement("strong");
            lineTotal.className = "cart-line-total";
            lineTotal.textContent = line.lineTotal + " ETB";

            controls.appendChild(decrease);
            controls.appendChild(qty);
            controls.appendChild(increase);
            controls.appendChild(remove);
            controls.appendChild(lineTotal);

            row.appendChild(info);
            row.appendChild(controls);
            cartItems.appendChild(row);
        });

        summaryCount.textContent = String(summary.count);
        summarySubtotal.textContent = summary.total + " ETB";
        summaryTotal.textContent = summary.total + " ETB";
    }

    store.subscribe("cart", renderCart);
    renderCart();
});
