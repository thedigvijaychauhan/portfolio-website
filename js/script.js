// ===============================
// Typing Effect
// ===============================

const typingElement = document.getElementById("typing");

const words = [
    "Frontend Web Developer",
    "Freelancer",
    "UI / UX Designer",
    "Responsive Website Expert"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!deleting) {

        typingElement.textContent =
            currentWord.substring(0, charIndex++);

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1200);

            return;
        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, charIndex--);

        if (charIndex < 0) {

            deleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);

}

typeEffect();


// ===============================
// Scroll To Top Button
// ===============================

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


// ===============================
// Sticky Navbar Shadow
// ===============================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        header.style.boxShadow =
            "0 8px 25px rgba(0,0,0,.25)";

    } else {

        header.style.boxShadow = "none";

    }

});


// ===============================
// Fade Animation
// ===============================

const fadeElements =
document.querySelectorAll(
".service-card,.card,.about-card,.contact-wrapper,.hero-left,.hero-right"
);

const observer =
new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.2
});

fadeElements.forEach(el=>{

el.classList.add("fade");

observer.observe(el);

});


// ===============================
// Active Navbar
// ===============================

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=
section.offsetTop-150;

const sectionHeight=
section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


// ===============================
// Smooth Anchor Scroll
// ===============================

document.querySelectorAll('a[href^="#"]')
.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(
this.getAttribute("href")
);

target.scrollIntoView({

behavior:"smooth"

});

});

});


// ===============================
// Contact Form
// ===============================

// ===============================
// EMAIL JS CONTACT FORM
// ===============================

emailjs.init({
    publicKey: "k0i8IMkka2IcHf4ym"
});

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {

    e.preventDefault();

    // Admin Email
    emailjs.sendForm(
        "service_l99lvd7",
        "template_q3j6kzp",
        this
    )
    .then(() => {

        // Client Auto Reply
        return emailjs.send(
            "service_l99lvd7",
            "template_2oaf62m",   // <-- Auto-Reply Template ID
            {
                from_name: form.from_name.value,
                from_email: form.from_email.value,
                subject: form.subject.value,
                message: form.message.value
            }
        );

    })
    .then(() => {

        alert("✅ Message Sent Successfully!");

        form.reset();

    })
    .catch((error) => {

        console.error(error);

        alert("❌ Failed to Send Message!");

    });

});

// ===============================
// Image Hover Effect
// ===============================

document.querySelectorAll(".service-card img")
.forEach(img=>{

img.addEventListener("mouseenter",()=>{

img.style.filter="brightness(1.1)";

});

img.addEventListener("mouseleave",()=>{

img.style.filter="brightness(1)";

});

});


// ===============================
// Loading Animation
// ===============================

window.addEventListener("load",()=>{

document.body.classList.add("loaded");

});


// ===============================
// Console Welcome
// ===============================

console.log("%cWelcome To Digvijay Portfolio 🚀",
"color:#38bdf8;font-size:20px;font-weight:bold;");