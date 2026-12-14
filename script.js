// MEAL BRIDGE - shared script for all pages

// ---------- Mobile menu ----------
function toggleMenu() {
    const links = document.getElementById("navLinks");
    if (links) {
        links.classList.toggle("open");
    }
}

// ---------- Dropdown menus (click / tap) ----------
document.querySelectorAll(".drop-btn").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
        event.stopPropagation();
        const parent = btn.parentElement;
        const isOpen = parent.classList.contains("open");

        document.querySelectorAll(".dropdown.open").forEach(function (d) {
            d.classList.remove("open");
            d.querySelector(".drop-btn").setAttribute("aria-expanded", "false");
        });

        if (!isOpen) {
            parent.classList.add("open");
            btn.setAttribute("aria-expanded", "true");
        }
    });
});

// Close dropdowns when clicking anywhere else
document.addEventListener("click", function () {
    document.querySelectorAll(".dropdown.open").forEach(function (d) {
        d.classList.remove("open");
        d.querySelector(".drop-btn").setAttribute("aria-expanded", "false");
    });
});

// ---------- Form handling ----------
// Each entry: form id -> [message element id, success message]
const forms = {
    donateForm:    ["donateMessage",    "Thank you! Your food donation has been recorded. We will contact you soon."],
    requestForm:   ["requestMessage",   "Thank you! Your food request has been recorded. We will contact you soon."],
    registerForm:  ["registerMessage",  "Thank you! Your donor registration has been submitted successfully."],
    volunteerForm: ["volunteerMessage", "Thank you for volunteering! Our team will get in touch with you."],
    contactForm:   ["contactMessage",   "Thank you! Your message has been sent. We will reply soon."]
};

Object.keys(forms).forEach(function (formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const message = document.getElementById(forms[formId][0]);
        if (message) {
            message.textContent = forms[formId][1];
            message.classList.remove("error");
        }

        form.reset();
    });
});

// ---------- Stop past dates in date pickers ----------
const today = new Date().toISOString().split("T")[0];
["donationDate", "requiredDate"].forEach(function (id) {
    const input = document.getElementById(id);
    if (input) input.setAttribute("min", today);
});
