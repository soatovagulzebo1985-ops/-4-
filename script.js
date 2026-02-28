// 3D Mouse Parallax Effect
const cards = document.querySelectorAll(".card, .project-card");

cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = -(y - centerY) / 15;
        const rotateY = (x - centerX) / 15;

        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
});

// Scroll Reveal Animation
window.addEventListener("scroll", () => {
    const elements = document.querySelectorAll("section");
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screen = window.innerHeight;

        if(position < screen - 100){
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
});

document.querySelectorAll("section").forEach(sec=>{
    sec.style.opacity="0";
    sec.style.transform="translateY(50px)";
    sec.style.transition="0.8s";
});
