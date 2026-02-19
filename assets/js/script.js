// Memastikan halaman dimuat dari paling atas
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
}

// Efek sederhana saat scroll (elemen muncul pelan-pelan)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Targetkan elemen yang mau dianimasikan
document.querySelectorAll('.project-item, .manifesto').forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
    observer.observe(el);
});