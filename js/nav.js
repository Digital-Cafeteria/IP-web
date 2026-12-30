(function () {
    "use strict";

    const SESSION_KEY = "cafeteriaSession";
    const LOGIN_URL = "../authentication/login.html";

    function readSession() {
        try {
            const raw = sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (e) {
            return null;
        }
    }

    document.addEventListener("DOMContentLoaded", function () {
        const session = readSession();
        const staff = Boolean(session && session.role === "staff");

        document.querySelectorAll(".staff-only").forEach(function (el) {
            el.hidden = !staff;
        });

        document.querySelectorAll(".login-link").forEach(function (el) {
            el.hidden = Boolean(session);
        });

        document.querySelectorAll(".nav-user").forEach(function (el) {
            el.textContent = session && session.name
                ? session.name.split(" ")[0]
                : "";
            el.hidden = !session;
        });

        if (document.body && document.body.dataset.staffPage) {
            const main = document.querySelector("main");
            const denied = document.getElementById("access-denied");

            if (!staff) {
                if (main) main.hidden = true;
                if (denied) {
                    denied.hidden = false;
                    const link = denied.querySelector("a");
                    if (link) {
                        const parts = window.location.pathname.split("/");
                        const relative = "../" + parts.slice(-2).join("/");
                        link.href = LOGIN_URL + "?next=" + encodeURIComponent(relative);
                    }
                }
            } else {
                if (main) main.hidden = false;
                if (denied) denied.hidden = true;
            }
        }
    });
})();
