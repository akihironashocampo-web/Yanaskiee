console.log("Hello World!");

/* =========================
   OPEN LETTER + MUSIC
========================= */
function openLetter(){

document.querySelector(".container").style.display = "none";
document.getElementById("letter").style.display = "block";

/* MUSIC */
const music = document.getElementById("music");
if(music){
music.play().catch(()=>{});
}

document.getElementById("letter").scrollTo(0,0);
}

/* =========================
   IG CAROUSEL (FIXED)
========================= */
const slides = [
{
img: "Love2.jpg",
cap: "You're so sexy here love 🔥"
},
{
img: "Love1.jpg",
cap: "my wifey, this is your own Loppy 🤍"
},
{
img: "love3.jpg",
cap: "I love little Yana and I can't wait us having our very own little Yana 🤍"
}
];

let i = 0;

function startCarousel(){

setInterval(() => {

const img = document.getElementById("storyImage");
const cap = document.getElementById("caption");

if(!img || !cap) return;

img.src = slides[i].img;
cap.innerText = slides[i].cap;

i++;

if(i >= slides.length){
i = 0;
}

}, 3000);

}

/* AUTO START */
window.addEventListener("load", () => {
startCarousel();
});

/* =========================
   ZOOM IMAGE
========================= */
function openZoom(img){

const zoomBox = document.getElementById("zoomBox");
const zoomImg = document.getElementById("zoomImg");

if(!zoomBox || !zoomImg) return;

zoomBox.style.display = "flex";
zoomImg.src = img.src;

}

function closeZoom(){
document.getElementById("zoomBox").style.display = "none";
}

/* =========================
   MUSIC AUTOPLAY FIX
========================= */
window.addEventListener("click", () => {

const music = document.getElementById("music");

if(music){
music.play().catch(()=>{});
}

}, { once:true });

/* =========================
   PASSWORD FIX (UPDATED)
========================= */
function checkPassword(){

const input = document.getElementById("passwordInput").value;
const box = document.getElementById("box");
const lock = document.getElementById("lockScreen");
const main = document.querySelector(".container");

if(input === "JuliaNash"){

lock.style.display = "none";
main.style.display = "flex";

}else{

document.getElementById("errorMsg").innerText = "Wrong password baby 😭";

if(box){
box.classList.add("shake");
setTimeout(() => box.classList.remove("shake"), 400);
}

}

}