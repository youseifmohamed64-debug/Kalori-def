// ===========================
// Dark Mode
// ===========================

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        darkBtn.innerHTML = "☀️";

    } else {

        darkBtn.innerHTML = "🌙";

    }

});

// ===========================
// Scroll To Top
// ===========================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ===========================
// Smooth Scroll
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

});

// ===========================
// BMI Calculator
// ===========================

function calculateBMI() {

    const weight = parseFloat(document.getElementById("weight").value);

    const height = parseFloat(document.getElementById("height").value) / 100;

    const result = document.getElementById("result");

    if (!weight || !height) {

        result.innerHTML = "Please enter valid values.";

        return;

    }

    const bmi = weight / (height * height);

    let status = "";

    if (bmi < 18.5) {

        status = "Underweight";

    } else if (bmi < 25) {

        status = "Normal";

    } else if (bmi < 30) {

        status = "Overweight";

    } else {

        status = "Obese";

    }

    result.innerHTML =
        `BMI: ${bmi.toFixed(1)} (${status})`;

}
// ===========================
// Calories Calculator
// ===========================

function calculateCalories() {

    const age = parseFloat(document.getElementById("age").value);

    const weight = parseFloat(document.getElementById("weightCal").value);

    const height = parseFloat(document.getElementById("heightCal").value);

    const result = document.getElementById("caloriesResult");

    if (!age || !weight || !height) {

        result.innerHTML = "Please enter valid values.";

        return;

    }

    // Mifflin-St Jeor Equation (Male)
    const calories =
        (10 * weight) +
        (6.25 * height) -
        (5 * age) +
        5;

    result.innerHTML =
        `Estimated Calories: ${Math.round(calories)} kcal/day`;

}

// ===========================
// Reveal Animation
// ===========================

const revealElements = document.querySelectorAll(".card, .section, .hero-content");

function revealOnScroll() {

    const trigger = window.innerHeight - 100;

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < trigger) {

            item.style.opacity = "1";
            item.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(item => {

    item.style.opacity = "0";
    item.style.transform = "translateY(40px)";
    item.style.transition = "all .7s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ===========================
// Navbar Effect
// ===========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.padding = "12px 8%";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.15)";

    } else {

        navbar.style.padding = "18px 8%";
        navbar.style.boxShadow = "0 5px 18px rgba(0,0,0,.08)";

    }

});

// ===========================
// Active Navigation Link
// ===========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (window.scrollY >= top) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ===========================
// Welcome Message
// ===========================

window.addEventListener("load", () => {

    console.log("Welcome to KaloriDef");

});