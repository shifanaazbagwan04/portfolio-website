// ================= DARK MODE TOGGLE =================

const darkModeButton = document.createElement("button");

darkModeButton.innerHTML = "🌙";

darkModeButton.style.position = "fixed";
darkModeButton.style.bottom = "20px";
darkModeButton.style.right = "20px";
darkModeButton.style.padding = "12px 15px";
darkModeButton.style.border = "none";
darkModeButton.style.borderRadius = "50%";
darkModeButton.style.cursor = "pointer";
darkModeButton.style.fontSize = "18px";
darkModeButton.style.background = "#38bdf8";
darkModeButton.style.zIndex = "1000";

document.body.appendChild(darkModeButton);


// Toggle Light Mode

darkModeButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

});




// ================= CONTACT FORM VALIDATION =================

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

    e.preventDefault();

    const name = form.querySelector("input[type='text']");
    const email = form.querySelector("input[type='email']");
    const message = form.querySelector("textarea");

    if(
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
    ){

        alert("Please fill all fields ❌");

    }
    else{

        alert("Message Sent Successfully ✅");

        form.reset();

    }

});




// ================= SCROLL ANIMATION =================

const cards = document.querySelectorAll(
    ".skill-card, .project-card"
);

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < window.innerHeight - 100){

            card.style.opacity = "1";

            card.style.transform = "translateY(0)";

        }

    });

});


// Initial Card State

cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(50px)";

    card.style.transition = "0.6s";

});




// ================= TYPING EFFECT =================

const typingText = document.querySelector(".hero-content h2");

const roles = [

    "Java Full Stack Developer"

];

let roleIndex = 0;
let charIndex = 0;

function typeEffect(){

    if(charIndex < roles[roleIndex].length){

        typingText.textContent +=
            roles[roleIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 100);

    }
    else{

        setTimeout(eraseEffect, 1500);

    }

}


function eraseEffect(){

    if(charIndex > 0){

        typingText.textContent =
            roles[roleIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 50);

    }
    else{

        roleIndex++;

        if(roleIndex >= roles.length){

            roleIndex = 0;

        }

        setTimeout(typeEffect, 300);

    }

}

typingText.textContent = "";

typeEffect();