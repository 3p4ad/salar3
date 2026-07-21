// =====================================
// ZANA BARBER
// script.js
// =====================================

// ==========================
// MOBILE MENU
// ==========================

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");
const headerTools = document.querySelector(".header-tools");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navMenu.classList.toggle("active");
        headerTools.classList.toggle("active");

    });

    document.querySelectorAll("#navMenu a").forEach(link=>{

        link.addEventListener("click",()=>{

            navMenu.classList.remove("active");
            headerTools.classList.remove("active");

        });

    });

}
// ==========================
// LANGUAGE
// ==========================
// ==========================
// LANGUAGE
// ==========================

const language = document.getElementById("language");

function changeLanguage(lang){

    document.documentElement.lang = lang;

    document.documentElement.dir =
        lang === "en" ? "ltr" : "rtl";

    document.querySelectorAll("[data-ckb]").forEach(item=>{

        if(item.dataset[lang]){

            item.textContent = item.dataset[lang];

        }

    });

}

if(language){

    const savedLang = localStorage.getItem("language") || "ckb";

    language.value = savedLang;

    changeLanguage(savedLang);

    language.addEventListener("change",()=>{

        const lang = language.value;

        localStorage.setItem("language",lang);

        changeLanguage(lang);

    });

}
// ==========================
// SHOP STATUS
// ==========================

const shopStatus = document.querySelectorAll("#shopStatus");

function updateShopStatus() {

    const hour = new Date().getHours();

    shopStatus.forEach(status => {

        if (hour >= 9 && hour < 23) {

            status.innerHTML = "🟢 Open Now";

            status.style.color = "#22c55e";

        } else {

            status.innerHTML = "🔴 Closed";

            status.style.color = "#ef4444";

        }

    });

}

updateShopStatus();

setInterval(updateShopStatus,60000);

// ==========================
// BOOKING FORM
// ==========================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            document.getElementById("name").value;

        const phone =
            document.getElementById("phone").value;

        const service =
            document.getElementById("service").value;

        const date =
            document.getElementById("date").value;

        const time =
            document.getElementById("time").value;

        const message =
            document.getElementById("message").value;

        const text =`
🪒 ZANA BARBER

👤 Name: ${name}

📞 Phone: ${phone}

✂ Service: ${service}

📅 Date: ${date}

🕒 Time: ${time}

📝 Notes:
${message}`;

        const url =
`https://wa.me/9647830929916?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

        bookingForm.reset();

    });

}

// ==========================
// CONTACT FORM
// ==========================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name =
            document.getElementById("name").value;

        const phone =
            document.getElementById("phone").value;

        const message =
            document.getElementById("message").value;

        const text =`
📩 Contact Form

👤 Name: ${name}

📞 Phone: ${phone}

💬 Message:
${message}`;

        const url =
`https://wa.me/9647830929916?text=${encodeURIComponent(text)}`;

        window.open(url, "_blank");

        contactForm.reset();

    });

}

// ==========================
// HEADER EFFECT
// ==========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.background = "rgba(17,17,17,.98)";
        header.style.boxShadow = "0 12px 35px rgba(0,0,0,.18)";
        header.style.padding = "12px 6%";

    } else {

        header.style.background = "rgba(17,17,17,.95)";
        header.style.boxShadow = "";
        header.style.padding = "16px 6%";

    }

});

// ==========================
// ACTIVE MENU
// ==========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        const href = link.getAttribute("href");

        if (href === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==========================
// IMAGE HOVER EFFECT
// ==========================

const images = document.querySelectorAll(
    ".gallery-item img, .service-card img, .before-card img"
);

images.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.filter = "brightness(1.05)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.filter = "brightness(1)";

    });

});

// ==========================
// END
// ==========================
