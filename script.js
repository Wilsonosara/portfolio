// Mouse parallax tracking
document.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth) * 2 - 1;
    const y = (e.clientY / window.innerHeight) * 2 - 1;

    document.body.style.setProperty("--mouseX", x * 100);
    document.body.style.setProperty("--mouseY", y * 100);

    // Interactive orbit tilt
    const orbit = document.querySelector(".orbit");
    orbit.style.transform = `rotateX(${y * 10}deg) rotateY(${x * 10}deg)`;
});

// Magnetic button hover effect
document.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px) scale(1.1)`;
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0,0) scale(1)";
    });
});

// Contact form animation
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();
    const status = document.querySelector(".status");
    status.textContent = "Sending...";
    status.style.color = "#00eaff";

    setTimeout(() => {
        status.textContent = "Message Sent Successfully 🚀";
        status.style.color = "#6bff00";
    }, 1200);
});

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        scrollBtn.classList.add("show");
    } else {
        scrollBtn.classList.remove("show");
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

const themeToggle = document.getElementById("themeToggle");
let isLight = false;

themeToggle.addEventListener("click", () => {
    isLight = !isLight;

    if (isLight) {
        document.body.classList.add("lightMode");
        themeToggle.innerHTML = `<i class="fas fa-sun"></i>`;
    } else {
        document.body.classList.remove("lightMode");
        themeToggle.innerHTML = `<i class="fas fa-moon"></i>`;
    }
});
