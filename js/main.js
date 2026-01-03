// html elemanlarına eriş
const menuBtn = document.querySelector("#menu-btn");
const navbar = document.querySelector("nav");

// menu bytonuna tıklayınca nav kısmını aç-kapat yapan fonksiyon
menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");
});