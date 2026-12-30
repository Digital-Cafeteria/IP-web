(function () {
    "use strict";

    const USERS_KEY = "cafeteriaUsers";
    const SESSION_KEY = "cafeteriaSession";
    const HOME_URL = "../customer/customer-home.html";

    function readJSON(storage, key, fallback) {
        try {
            const raw = storage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch (e) {
            return fallback;
        }
    }

    function getUsers() {
        const users = readJSON(localStorage, USERS_KEY, []);
        return Array.isArray(users) ? users : [];
    }

    function saveUsers(users) {
        try {
            localStorage.setItem(USERS_KEY, JSON.stringify(users));
        } catch (e) {}
    }

    function getSession() {
        return (
            readJSON(sessionStorage, SESSION_KEY, null) ||
            readJSON(localStorage, SESSION_KEY, null)
        );
    }

    function saveSession(session, remember) {
        try {
            localStorage.removeItem(SESSION_KEY);
            sessionStorage.removeItem(SESSION_KEY);
            const target = remember ? localStorage : sessionStorage;
            target.setItem(SESSION_KEY, JSON.stringify(session));
        } catch (e) {}
    }

    function updateStoredSession(updated) {
        try {
            if (sessionStorage.getItem(SESSION_KEY)) {
                sessionStorage.setItem(SESSION_KEY, JSON.stringify(updated));
            } else {
                localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
            }
        } catch (e) {}
    }

    function clearSession() {
        try {
            localStorage.removeItem(SESSION_KEY);
            sessionStorage.removeItem(SESSION_KEY);
        } catch (e) {}
    }

    function findUserByEmail(email) {
        const normalized = String(email || "").trim().toLowerCase();
        return getUsers().find(function (u) {
            return u.email && u.email.toLowerCase() === normalized;
        });
    }

    function showFormError(el, message) {
        if (!el) return;
        el.textContent = message;
        el.hidden = !message;
    }

    function showSuccess(el, message) {
        if (!el) return;
        if (message) el.textContent = message;
        el.classList.add("show");
        if (typeof el.scrollIntoView === "function") {
            el.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
    }

    function getInitials(name) {
        const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
        if (!parts.length) return "AB";
        return parts.slice(0, 2).map(function (p) {
            return p.charAt(0).toUpperCase();
        }).join("");
    }

    function formatNameFromEmail(email) {
        const local = String(email || "").split("@")[0];
        return local
            .split(/[._-]+/)
            .filter(Boolean)
            .map(function (part) {
                return part.charAt(0).toUpperCase() + part.slice(1);
            })
            .join(" ") || "Customer";
    }

    document.querySelectorAll(".toggle-password").forEach(function (button) {
        button.addEventListener("click", function () {
            const wrap = button.closest(".password-wrap");
            const input = wrap ? wrap.querySelector("input") : null;
            if (!input) return;
            const isHidden = input.type === "password";
            input.type = isHidden ? "text" : "password";
            button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
        });
    });

    const loginForm = document.getElementById("login-form");
    if (loginForm) {
        const emailInput = document.getElementById("email");
        const passwordInput = document.getElementById("password");
        const rememberInput = document.getElementById("remember");
        const loginError = document.getElementById("login-error");
        const params = new URLSearchParams(window.location.search);
        const prefillEmail = params.get("email");

        if (prefillEmail && emailInput) {
            emailInput.value = prefillEmail;
        }

        [emailInput, passwordInput].forEach(function (input) {
            if (input) {
                input.addEventListener("input", function () {
                    showFormError(loginError, "");
                });
            }
        });

        loginForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!loginForm.reportValidity()) return;

            const email = emailInput.value.trim();
            const password = passwordInput.value;
            const remember = rememberInput ? rememberInput.checked : false;
            const registered = findUserByEmail(email);

            if (registered && registered.password !== password) {
                showFormError(loginError, "Incorrect password. Please try again.");
                return;
            }

            showFormError(loginError, "");
            const account = registered || {
                name: formatNameFromEmail(email),
                email: email,
                userid: "",
                phone: "",
                diet: "No preference"
            };

            saveSession({
                name: account.name,
                email: account.email,
                userid: account.userid || "",
                phone: account.phone || "",
                diet: account.diet || "No preference",
                role: account.role || "customer"
            }, remember);

            const next = params.get("next");
            window.location.href = next && next.indexOf("..") === 0
                ? next
                : HOME_URL;
        });
    }

    const registerForm = document.getElementById("register-form");
    if (registerForm) {
        const nameInput = document.getElementById("fullname");
        const userIdInput = document.getElementById("userid");
        const emailInput = document.getElementById("email");
        const phoneInput = document.getElementById("phone");
        const passwordInput = document.getElementById("password");
        const confirmInput = document.getElementById("confirm");
        const strengthEl = document.getElementById("strength");
        const roleSelect = document.getElementById("role");
        const registerError = document.getElementById("register-error");

        function syncConfirm() {
            if (!confirmInput || !passwordInput) return;
            const mismatch = confirmInput.value && confirmInput.value !== passwordInput.value;
            confirmInput.setCustomValidity(mismatch ? "Passwords do not match." : "");
        }

        function updateStrength() {
            if (!strengthEl || !passwordInput) return;
            const value = passwordInput.value;
            if (!value) {
                strengthEl.textContent = "";
                strengthEl.style.color = "";
                return;
            }

            let score = 0;
            if (value.length >= 8) score++;
            if (value.length >= 12) score++;
            if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
            if (/[0-9]/.test(value)) score++;
            if (/[^A-Za-z0-9]/.test(value)) score++;

            if (score <= 2) {
                strengthEl.textContent = "Weak password";
                strengthEl.style.color = "var(--danger)";
            } else if (score <= 3) {
                strengthEl.textContent = "Medium password";
                strengthEl.style.color = "var(--warning)";
            } else {
                strengthEl.textContent = "Strong password";
                strengthEl.style.color = "var(--success)";
            }
        }

        if (passwordInput) {
            passwordInput.addEventListener("input", function () {
                updateStrength();
                syncConfirm();
            });
        }

        if (confirmInput) {
            confirmInput.addEventListener("input", function () {
                syncConfirm();
                if (confirmInput.value === passwordInput.value) {
                    confirmInput.classList.remove("show-error");
                }
            });
        }

        registerForm.addEventListener("submit", function (event) {
            event.preventDefault();
            syncConfirm();
            showFormError(registerError, "");

            if (!registerForm.reportValidity()) {
                if (confirmInput && confirmInput.validationMessage) {
                    confirmInput.classList.add("show-error");
                }
                return;
            }

            const email = emailInput.value.trim();
            if (findUserByEmail(email)) {
                showFormError(registerError, "An account with this email already exists. Please log in.");
                return;
            }

            const users = getUsers();
            users.push({
                name: nameInput.value.trim(),
                userid: userIdInput.value.trim(),
                email: email,
                phone: phoneInput.value.trim(),
                diet: "No preference",
                role: roleSelect ? roleSelect.value : "customer",
                password: passwordInput.value
            });
            saveUsers(users);

            window.location.href = "login.html?email=" + encodeURIComponent(email);
        });
    }

    const forgotForm = document.getElementById("forgot-password-form");
    if (forgotForm) {
        forgotForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!forgotForm.reportValidity()) return;
            showSuccess(document.getElementById("sent"), "Check your email for the reset link.");
            forgotForm.reset();
        });
    }

    const profileForm = document.getElementById("profile-form");
    if (profileForm) {
        const nameInput = document.getElementById("fullname");
        const emailInput = document.getElementById("email");
        const phoneInput = document.getElementById("phone");
        const dietSelect = document.getElementById("diet");
        const nameDisplay = document.getElementById("profile-name");
        const metaDisplay = document.getElementById("profile-meta");
        const avatarDisplay = document.getElementById("profile-avatar");
        const savedMsg = document.getElementById("saved");
        const logoutLink = document.getElementById("logout-link");

        const session = getSession();
        if (session) {
            const storedUser = findUserByEmail(session.email) || {};
            const merged = Object.assign({}, storedUser, session);

            if (nameInput && merged.name) nameInput.value = merged.name;
            if (emailInput && merged.email) emailInput.value = merged.email;
            if (phoneInput && merged.phone) phoneInput.value = merged.phone;
            if (dietSelect && merged.diet) {
                const hasOption = Array.from(dietSelect.options).some(function (opt) {
                    return opt.value === merged.diet;
                });
                if (hasOption) dietSelect.value = merged.diet;
            }

            if (nameDisplay && merged.name) nameDisplay.textContent = merged.name;
            if (avatarDisplay && merged.name) avatarDisplay.textContent = getInitials(merged.name);
            if (metaDisplay) {
                const roleLabel = merged.role === "staff" ? "Staff" : "Student";
                metaDisplay.textContent = merged.userid
                    ? roleLabel + ", ID " + merged.userid
                    : (merged.email || "");
            }
        }

        profileForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!profileForm.reportValidity()) return;

            const currentSession = getSession();
            const updated = {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                phone: phoneInput.value.trim(),
                diet: dietSelect.value,
                role: (currentSession && currentSession.role) || "customer"
            };

            if (currentSession) {
                const users = getUsers();
                const idx = users.findIndex(function (u) {
                    return u.email && u.email.toLowerCase() === currentSession.email.toLowerCase();
                });
                const userid = currentSession.userid || (idx !== -1 ? users[idx].userid : "");

                if (idx !== -1) {
                    users[idx] = Object.assign({}, users[idx], updated, { userid: userid });
                    saveUsers(users);
                }

                updated.userid = userid;
                updateStoredSession(updated);
            }

            if (nameDisplay) nameDisplay.textContent = updated.name;
            if (avatarDisplay) avatarDisplay.textContent = getInitials(updated.name);
            if (metaDisplay) {
                const uid = (currentSession && currentSession.userid) || "";
                const roleLabel = updated.role === "staff" ? "Staff" : "Student";
                metaDisplay.textContent = uid ? roleLabel + ", ID " + uid : updated.email;
            }

            showSuccess(savedMsg, "Your changes are saved.");
        });

        const passwordForm = document.getElementById("password-form");
        if (passwordForm) {
            const currentInput = document.getElementById("current");
            const newInput = document.getElementById("new");

            currentInput.addEventListener("input", function () {
                currentInput.setCustomValidity("");
            });

            passwordForm.addEventListener("submit", function (event) {
                event.preventDefault();
                currentInput.setCustomValidity("");

                if (!passwordForm.reportValidity()) return;

                const activeSession = getSession();
                const targetEmail = (activeSession && activeSession.email) || emailInput.value.trim();
                const users = getUsers();
                const idx = users.findIndex(function (u) {
                    return u.email && u.email.toLowerCase() === targetEmail.toLowerCase();
                });

                if (idx !== -1 && users[idx].password !== currentInput.value) {
                    currentInput.setCustomValidity("Current password is incorrect.");
                    currentInput.reportValidity();
                    return;
                }

                if (idx !== -1) {
                    users[idx].password = newInput.value;
                    saveUsers(users);
                }

                passwordForm.reset();
                showSuccess(savedMsg, "Your password has been updated.");
            });
        }

        if (logoutLink) {
            logoutLink.addEventListener("click", function () {
                clearSession();
            });
        }
    }
})();
