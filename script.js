// ===========================
// Dark Mode
// ===========================

const darkBtn = document.getElementById("darkModeBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        darkBtn.textContent = "☀️";

    } else {

        darkBtn.textContent = "🌙";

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

        top:0,

        behavior:"smooth"

    });

});

// ===========================
// Smooth Scroll
// ===========================

document.querySelectorAll('a[href^="#"]').forEach(link=>{

    link.addEventListener("click",function(e){

        e.preventDefault();

        const target=document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});
// ===========================
// Health Calculator
// ===========================

function calculateHealth() {

    const age = Number(document.getElementById("age").value);
    const height = Number(document.getElementById("height").value);
    const weight = Number(document.getElementById("weight").value);
    const gender = document.getElementById("gender").value;
    const activity = Number(document.getElementById("activity").value);

    const result = document.getElementById("result");

    if (!age || !height || !weight) {

        result.innerHTML =
            "<strong>Please enter valid values.</strong>";

        return;

    }

    // BMI
    const bmi = weight / Math.pow(height / 100, 2);

    let bmiStatus = "";

    if (bmi < 18.5) {

        bmiStatus = "Underweight";

    } else if (bmi < 25) {

        bmiStatus = "Normal Weight";

    } else if (bmi < 30) {

        bmiStatus = "Overweight";

    } else {

        bmiStatus = "Obese";

    }

    // BMR
    let bmr;

    if (gender === "male") {

        bmr =
            10 * weight +
            6.25 * height -
            5 * age +
            5;

    } else {

        bmr =
            10 * weight +
            6.25 * height -
            5 * age -
            161;

    }

    const calories = Math.round(bmr * activity);

    // Ideal Weight
    const idealWeight =
        gender === "male"
            ? 50 + 0.9 * (height - 152)
            : 45.5 + 0.9 * (height - 152);

    // Protein
    const protein = Math.round(weight * 1.6);

    // Water
    const water = (weight * 35) / 1000;

    result.innerHTML = `
        <strong>BMI:</strong> ${bmi.toFixed(1)} (${bmiStatus})<br><br>

        <strong>Ideal Weight:</strong> ${idealWeight.toFixed(1)} kg<br><br>

        <strong>Daily Calories:</strong> ${calories} kcal/day<br><br>

        <strong>Protein Needs:</strong> ${protein} g/day<br><br>

        <strong>Water Intake:</strong> ${water.toFixed(1)} L/day
    `;

}
// ===========================
// Reveal Animation
// ===========================

const revealElements = document.querySelectorAll(
    ".card, .section, .calculator, .hero-content"
);

function revealOnScroll() {

    const trigger = window.innerHeight - 100;

    revealElements.forEach(element => {

        const top = element.getBoundingClientRect().top;

        if (top < trigger) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition = "all .7s ease";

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

        const height = section.offsetHeight;

        if (window.scrollY >= top &&
            window.scrollY < top + height) {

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
// Input Validation
// ===========================

const numberInputs = document.querySelectorAll(
    "#age, #height, #weight"
);

numberInputs.forEach(input => {

    input.addEventListener("input", () => {

        if (input.value < 0) {

            input.value = "";

        }

    });

});

// ===========================
// Welcome Message
// ===========================

window.addEventListener("load", () => {

    console.log("Welcome to KaloriDef");

    revealOnScroll();

});

// ===========================
// Enter Key Support
// ===========================

numberInputs.forEach(input => {

    input.addEventListener("keypress", function (e) {

        if (e.key === "Enter") {

            calculateHealth();

        }

    });

});

// ===========================
// Button Hover Effect
// ===========================

document.querySelectorAll("button").forEach(button => {

    button.addEventListener("mouseenter", () => {

        button.style.transform = "scale(1.03)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "scale(1)";

    });

});

// ===========================
// End Of File
// ===========================
