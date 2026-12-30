(function () {
    "use strict";

    const CART_KEY = "cafeteriaCart";
    const ORDERS_KEY = "cafeteriaOrders";
    const LAST_ORDER_KEY = "cafeteriaLastOrder";
    const FEEDBACK_KEY = "cafeteriaFeedback";
    const CART_EVENT = "cafeteria:cart";
    const ORDER_EVENT = "cafeteria:orders";
    const FEEDBACK_EVENT = "cafeteria:feedback";

    const MENU = window.CAFETERIA_MENU || {};
    const STATIONS = window.CAFETERIA_STATIONS || {};
    const STATION_KEYS = Object.keys(STATIONS);

    function readJSON(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function writeJSON(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (e) {}
    }

    function emit(name) {
        window.dispatchEvent(new CustomEvent(name));
    }

    const EVENTS = {
        cart: { event: CART_EVENT, key: CART_KEY },
        orders: { event: ORDER_EVENT, key: ORDERS_KEY },
        feedback: { event: FEEDBACK_EVENT, key: FEEDBACK_KEY }
    };

    function subscribe(type, handler) {
        const config = EVENTS[type] || EVENTS.orders;
        const eventName = config.event;
        const storageKey = config.key;

        function onStorage(event) {
            if (event.key === storageKey || event.key === null) {
                handler();
            }
        }

        window.addEventListener(eventName, handler);
        window.addEventListener("storage", onStorage);

        return function unsubscribe() {
            window.removeEventListener(eventName, handler);
            window.removeEventListener("storage", onStorage);
        };
    }

    function getCart() {
        const cart = readJSON(CART_KEY, {});
        return cart && typeof cart === "object" && !Array.isArray(cart) ? cart : {};
    }

    function saveCart(cart) {
        writeJSON(CART_KEY, cart);
        emit(CART_EVENT);
    }

    function addToCart(itemId, quantity) {
        const id = String(itemId);
        if (!MENU[id] || MENU[id].availability !== "Available") return;

        const cart = getCart();
        const qty = Math.max(1, Number(quantity) || 1);
        cart[id] = (Number(cart[id]) || 0) + qty;
        saveCart(cart);
    }

    function setCartQty(itemId, quantity) {
        const id = String(itemId);
        const cart = getCart();
        const qty = Number(quantity) || 0;

        if (qty <= 0 || !MENU[id]) {
            delete cart[id];
        } else {
            cart[id] = qty;
        }

        saveCart(cart);
    }

    function removeFromCart(itemId) {
        setCartQty(itemId, 0);
    }

    function clearCart() {
        saveCart({});
    }

    function getCartSummary() {
        const cart = getCart();
        const lines = [];
        let total = 0;
        let count = 0;

        Object.keys(cart).forEach(function (id) {
            const item = MENU[id];
            const qty = Number(cart[id]) || 0;
            if (!item || qty <= 0) return;

            const lineTotal = item.priceValue * qty;
            total += lineTotal;
            count += qty;

            lines.push({
                id: id,
                name: item.name,
                image: item.image,
                price: item.price,
                priceValue: item.priceValue,
                station: item.station,
                qty: qty,
                lineTotal: lineTotal
            });
        });

        return { lines: lines, total: total, count: count };
    }

    function deriveStatus(order) {
        if (order.status === "completed") return "completed";

        const values = order.stations.map(function (station) {
            return order.stationStatus[station] || "pending";
        });

        if (values.length && values.every(function (v) { return v === "ready"; })) {
            return "ready-for-pickup";
        }

        if (values.some(function (v) { return v === "preparing" || v === "ready"; })) {
            return "preparing";
        }

        return "pending";
    }

    function createOrder(options) {
        const items = (options.items || []).map(function (line) {
            const item = MENU[line.id];
            return {
                id: String(line.id),
                name: item.name,
                qty: Number(line.qty) || 1,
                priceValue: item.priceValue,
                station: item.station
            };
        }).filter(function (line) { return Boolean(line.name); });

        if (!items.length) return null;

        const stations = STATION_KEYS.filter(function (station) {
            return items.some(function (line) { return line.station === station; });
        });

        const stationStatus = {};
        stations.forEach(function (station) {
            stationStatus[station] = "pending";
        });

        return {
            id: String(options.id),
            createdAt: Number(options.createdAt) || Date.now(),
            customer: options.customer || null,
            serviceType: options.serviceType || "takeaway",
            table: options.table || "",
            address: options.address || "",
            items: items,
            stations: stations,
            stationStatus: stationStatus,
            stationStartedAt: {},
            status: "pending",
            demo: Boolean(options.demo)
        };
    }

    function seedDemoOrders() {
        let existing = null;
        try {
            existing = localStorage.getItem(ORDERS_KEY);
        } catch (e) {
            return;
        }
        if (existing !== null) return;

        const now = Date.now();
        const samples = [
            {
                id: "1042",
                createdAt: now - 8 * 60000,
                serviceType: "dine-in",
                table: "04",
                items: [{ id: "2", qty: 2 }, { id: "14", qty: 1 }],
                status: "pending"
            },
            {
                id: "1043",
                createdAt: now - 5 * 60000,
                serviceType: "dine-in",
                table: "02",
                items: [{ id: "12", qty: 1 }, { id: "6", qty: 2 }, { id: "20", qty: 2 }],
                status: "preparing"
            },
            {
                id: "1044",
                createdAt: now - 3 * 60000,
                serviceType: "takeaway",
                table: "",
                items: [{ id: "10", qty: 1 }, { id: "19", qty: 2 }, { id: "15", qty: 2 }],
                status: "pending"
            }
        ];

        const orders = samples.map(function (sample) {
            const order = createOrder(Object.assign({}, sample, { demo: true }));
            if (sample.status === "preparing") {
                order.stations.forEach(function (station, index) {
                    if (index === 0) {
                        order.stationStatus[station] = "preparing";
                        order.stationStartedAt[station] = sample.createdAt;
                    }
                });
                order.status = deriveStatus(order);
            }
            return order;
        });

        writeJSON(ORDERS_KEY, orders);
    }

    function getOrders() {
        seedDemoOrders();
        const orders = readJSON(ORDERS_KEY, []);
        return Array.isArray(orders) ? orders : [];
    }

    function saveOrders(orders) {
        writeJSON(ORDERS_KEY, orders);
        emit(ORDER_EVENT);
    }

    function getNextOrderId() {
        const orders = getOrders();
        const max = orders.reduce(function (highest, order) {
            const num = Number(order.id);
            return Number.isFinite(num) ? Math.max(highest, num) : highest;
        }, 1041);
        return String(max + 1);
    }

    function placeOrder(details) {
        const summary = getCartSummary();
        if (!summary.lines.length) return null;

        const orders = getOrders().filter(function (order) { return !order.demo; });
        const order = createOrder({
            id: getNextOrderId(),
            createdAt: Date.now(),
            customer: details.customer || null,
            serviceType: details.serviceType || "takeaway",
            table: details.table || "",
            address: details.address || "",
            items: summary.lines.map(function (line) {
                return { id: line.id, qty: line.qty };
            })
        });

        orders.push(order);
        saveOrders(orders);
        writeJSON(LAST_ORDER_KEY, { id: order.id, email: order.customer ? order.customer.email : "" });
        clearCart();
        return order;
    }

    function getLastOrder() {
        const ref = readJSON(LAST_ORDER_KEY, null);
        return ref && ref.id ? getOrder(ref.id) : null;
    }

    function getFeedback() {
        if (localStorage.getItem(FEEDBACK_KEY) !== null) {
            const stored = readJSON(FEEDBACK_KEY, []);
            return Array.isArray(stored) ? stored : [];
        }

        return [
            {
                orderId: "1042",
                customer: "Abebe Bekele",
                rating: 5,
                comment: "The Burger and Coca-Cola arrived hot and quickly. Great service!",
                date: new Date(Date.now() - 86400000).toLocaleDateString(),
                demo: true
            },
            {
                orderId: "1043",
                customer: "Sara Tadesse",
                rating: 4,
                comment: "Tibs and Coffee were delicious. Pickup was smooth and well organized.",
                date: new Date(Date.now() - 2 * 86400000).toLocaleDateString(),
                demo: true
            }
        ];
    }

    function addFeedback(entry) {
        const items = getFeedback().filter(function (item) { return !item.demo; });
        items.push({
            orderId: String(entry.orderId || ""),
            customer: entry.customer || "",
            rating: Number(entry.rating) || 0,
            comment: String(entry.comment || "").trim(),
            date: new Date().toLocaleDateString()
        });

        writeJSON(FEEDBACK_KEY, items);
        window.dispatchEvent(new CustomEvent(FEEDBACK_EVENT));
        return items;
    }

    function getOrder(orderId) {
        return getOrders().find(function (order) {
            return String(order.id) === String(orderId);
        }) || null;
    }

    function updateOrder(orderId, updater) {
        const orders = getOrders();
        let updated = null;

        orders.forEach(function (order) {
            if (String(order.id) === String(orderId)) {
                updater(order);
                order.status = deriveStatus(order);
                updated = order;
            }
        });

        if (updated) saveOrders(orders);
        return updated;
    }

    function setStationStatus(orderId, station, status) {
        return updateOrder(orderId, function (order) {
            if (order.status === "completed") return;
            if (Object.prototype.hasOwnProperty.call(order.stationStatus, station)) {
                order.stationStatus[station] = status;
                if (status === "preparing" && !order.stationStartedAt[station]) {
                    order.stationStartedAt[station] = Date.now();
                }
            }
        });
    }

    function sendToPickup(orderId) {
        return updateOrder(orderId, function (order) {
            order.stations.forEach(function (station) {
                order.stationStatus[station] = "ready";
            });
            order.status = "completed";
            order.completedAt = Date.now();
        });
    }

    window.CafeteriaOrders = {
        getMenu: function () { return MENU; },
        getStations: function () { return STATIONS; },
        getStationForItem: function (id) {
            return MENU[String(id)] ? MENU[String(id)].station : null;
        },
        getCart: getCart,
        addToCart: addToCart,
        setCartQty: setCartQty,
        removeFromCart: removeFromCart,
        clearCart: clearCart,
        getCartSummary: getCartSummary,
        getOrders: getOrders,
        getOrder: getOrder,
        getLastOrder: getLastOrder,
        placeOrder: placeOrder,
        getFeedback: getFeedback,
        addFeedback: addFeedback,
        setStationStatus: setStationStatus,
        sendToPickup: sendToPickup,
        subscribe: subscribe
    };
})();
