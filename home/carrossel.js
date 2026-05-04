document.addEventListener("DOMContentLoaded", () => {

    let index = 0;
    const slides = document.querySelectorAll(".slide");

    function showSlide(i) {
        slides.forEach(slide => slide.classList.remove("active"));
        slides[i].classList.add("active");
    }

    window.nextSlide = function () {
        index = (index + 1) % slides.length;
        showSlide(index);
    }

    window.prevSlide = function () {
        index = (index - 1 + slides.length) % slides.length;
        showSlide(index);
    }
     setInterval(() => {
    nextSlide();
}, 3000); // troca a cada 3 segundos
});