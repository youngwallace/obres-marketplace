const products = [
    { name: "W2 Forms — Starter", category: "W2 Forms", price: "$45.00", icon: "OBRES", description: "Custom W2 form templates with 30-day support." },
    { name: "POS Protocol Core", category: "NexGen Solution", price: "$1500.00", icon: "OBRES", description: "Connect checkout, inventory, payment and reporting systems with governed API access." },
    { name: "W2 Forms — Pro Pack", category: "W2 Forms", price: "$69.00", icon: "OBRES", description: "Full W2 Forms bundle: unlimited templates and priority support." },
    { name: "Micro-chip terminal mask", category: "Keys", price: "$2000.00", icon: "OBRES", description: "POS terminal Micro-chip mask codes." },
    { name: "Protocal Flash Keys", category: "Keys", price: "$800.00", icon: "OBRES", description: "101.1, 101.8, 201.3 protocol key packages." },
    { name: "TRC Secure Keys", category: "Keys", price: "$2000.00", icon: "OBRES", description: "TRC security checker keys for all accounts." },
    { name: "W2 Forms — Enterprise", category: "W2 Forms", price: "$149.00", icon: "OBRES", description: "White-label W2 Forms with integrations for teams." },
    { name: "AI Writer Extension", category: "AI Extension", price: "$29.00", icon: "OBRES", description: "Long-form AI writing assistant subscription for one year." },
    { name: "AI Vision Extension", category: "AI Extension", price: "$39.00", icon: "OBRES", description: "Image tagging and OCR AI extension for one year." },
    { name: "AI Translate Extension", category: "AI Extension", price: "$25.00", icon: "OBRES", description: "Real-time translation extension for one year." },
    { name: "AI Suite Bundle", category: "AI Bundle", price: "$79.00", icon: "OBRES", description: "All AI extensions bundled with one year of updates." },
    { name: "Custom order / top-up", category: "Custom", price: "Custom amount", icon: "OBRES", description: "A custom amount for a service or agreed account top-up." },
    { name: "Protocal Keys", category: "API Keys", price: "$1400.00", icon: "OBRES", description: "Live API keys for limitless transactions." }
];

function showAuthTab(tab) {
    document.querySelectorAll("[data-auth-tab]").forEach(button => {
        const active = button.dataset.authTab === tab;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll("[data-auth-form]").forEach(form => {
        form.classList.toggle("active", form.dataset.authForm === tab);
    });
}

function openLogin() {
    window.location.href = "login.html";
}

function openRegister() {
    window.location.href = "register.html";
}

function closeModal() {
    document.getElementById("authModal").style.display = "none";
}

function closeProduct() {
    document.getElementById("productModal").style.display = "none";
}

function toggleMenu() {
    document.getElementById("navigation").classList.toggle("active");
}

function renderProducts() {
    const grid = document.getElementById("productGrid");
    if (!grid) return;

    const search = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("categoryFilter").value;
    const filtered = products.filter(product =>
        (category === "All" || product.category === category) &&
        product.name.toLowerCase().includes(search)
    );

    grid.innerHTML = filtered.map(product => `
        <article class="product-card">
            <div class="product-icon">${product.icon}</div>
            <span class="product-category">${product.category}</span>
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="product-price">${product.price}</div>
            <div class="product-actions">
                <button class="details-btn" type="button" onclick="showProduct('${product.name.replace(/'/g, "\\'")}')">Details</button>
                <button class="buy-btn" type="button" onclick="openCheckout('${product.name.replace(/'/g, "\\'")}')">Buy now →</button>
            </div>
        </article>
    `).join("");
}

function showProduct(name) {
    const product = products.find(item => item.name === name);
    if (!product) return;
    document.getElementById("productDetails").innerHTML = `
        <div class="product-icon">${product.icon}</div>
        <span class="product-category">${product.category}</span>
        <h2>${product.name}</h2>
        <p>${product.description}</p>
        <div class="product-price">${product.price}</div>
        <button class="buy-btn full-buy-btn" type="button" onclick="closeProduct(); openCheckout('${product.name.replace(/'/g, "\\'")}')">Buy now →</button>
    `;
    document.getElementById("productModal").style.display = "flex";
}

function openCheckout(name) {
    const product = products.find(item => item.name === name);
    if (!product) return;

    document.getElementById("checkoutCategory").textContent = product.category;
    document.getElementById("checkoutName").textContent = product.name;
    document.getElementById("checkoutPrice").textContent = product.price;

    const customAmount = document.getElementById("customAmountWrap");
    const customInput = document.getElementById("customAmount");
    const custom = product.price === "Custom amount";
    customAmount.hidden = !custom;
    customInput.required = custom;

    document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
    document.getElementById("checkoutModal").style.display = "none";
}

document.querySelectorAll("[data-auth-tab]").forEach(button => {
    button.addEventListener("click", () => showAuthTab(button.dataset.authTab));
});

document.querySelectorAll("[data-show-auth]").forEach(button => {
    button.addEventListener("click", () => showAuthTab(button.dataset.showAuth));
});

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", event => {
        event.preventDefault();
        event.currentTarget.querySelector(".auth-submit").textContent = "Login Successful";
    });
}

const registerForm = document.getElementById("registerForm");
if (registerForm) {
    registerForm.addEventListener("submit", event => {
        event.preventDefault();
        const password = event.currentTarget.elements.password;
        const confirmPassword = event.currentTarget.elements.confirm_password;
        if (password.value !== confirmPassword.value) {
            confirmPassword.setCustomValidity("Passwords do not match.");
            confirmPassword.reportValidity();
            return;
        }
        confirmPassword.setCustomValidity("");
        event.currentTarget.querySelector(".auth-submit").textContent = "Account Created";
    });
}

const forgotPassword = document.getElementById("forgotPassword");
if (forgotPassword) {
    forgotPassword.addEventListener("click", event => {
        event.preventDefault();
        alert("Password recovery instructions will be sent to your email.");
    });
}

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) modal.style.display = "none";
    });
});

document.querySelectorAll('input[name="payment"]').forEach(option => {
    option.addEventListener("change", event => {
        const mpesa = event.target.value === "M-PESA";
        document.getElementById("mpesaPhoneWrap").hidden = !mpesa;
        document.getElementById("mpesaPhone").required = mpesa;
        const labels = {
            "M-PESA": "Continue with M-PESA",
            "ABSA Bank": "Continue with ABSA",
            "Paystack": "Continue to Paystack"
        };
        document.getElementById("paymentSubmit").textContent = labels[event.target.value];
    });
});

const checkoutForm = document.getElementById("checkoutForm");
if (checkoutForm) {
    checkoutForm.addEventListener("submit", event => {
        event.preventDefault();
        const method = new FormData(checkoutForm).get("payment");
        const submit = document.getElementById("paymentSubmit");
        submit.textContent = "Preparing " + method + " checkout...";
        submit.disabled = true;

        window.setTimeout(() => {
            submit.disabled = false;
            submit.textContent = method === "M-PESA"
                ? "Continue with M-PESA"
                : method === "ABSA Bank"
                    ? "Continue with ABSA"
                    : "Continue to Paystack";
            alert(method === "ABSA Bank"
                ? "ABSA checkout prepared. Add the merchant account details and live ABSA integration before accepting transfers."
                : "Payment checkout prepared. Connect the selected payment provider API to process live payments.");
        }, 700);
    });
}

const contactForm = document.getElementById("contactForm");
if (contactForm) {
    contactForm.addEventListener("submit", event => {
        event.preventDefault();
        event.currentTarget.reset();
        alert("Your request has been submitted.");
    });
}

renderProducts();
