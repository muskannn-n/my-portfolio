/* ============================= */
/* script.js */
/* ============================= */
let images = [
"https://picsum.photos/1200/600?random=1",
"https://picsum.photos/1200/600?random=2",
"https://picsum.photos/1200/600?random=3",
"https://picsum.photos/1200/600?random=4"
];


let index = 0;
const heroImg = document.getElementById("heroImage");


function changePhoto() {
index = (index + 1) % images.length;
heroImg.style.opacity = 0;
setTimeout(() => {
heroImg.src = images[index];
heroImg.style.opacity = 1;
}, 500);
}


setInterval(changePhoto, 10000); // 10 seconds auto-change


// Theme Toggle
const toggle = document.getElementById("themeToggle");
toggle.addEventListener("click", () => {
document.body.classList.toggle("light");
});