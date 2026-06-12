let currentPage = 1;
const totalPages = 16;

/* LETTER */

const letterText = `

Happy Birthday Gargi! 🎂💖

Today is all about celebrating
the amazing person you are.

We may not have met in person,
but that never stopped you from becoming
someone special.

Thank you for your kindness,
your positivity,
and all the smiles you bring.

May this year bring happiness,
success,
good health,
and beautiful memories.

Keep shining,
keep smiling,
and never stop being yourself.

Happy Birthday Gargi ❤️✨

`;

function startSurprise(){
    const music = document.getElementById("music");
music.play();

let count = 3;

const countdown =
document.getElementById("countdown");

countdown.innerHTML = count;

let timer = setInterval(()=>{

count--;

if(count > 0){

countdown.innerHTML = count;

}
else if(count === 0){

countdown.innerHTML = "🎉";

}
else{

clearInterval(timer);



music.play();

document
.getElementById("page1")
.classList.remove("active");

currentPage = 2;

document
.getElementById("page2")
.classList.add("active");

updateProgress();

createHearts();

createBalloons();

}

},1000);

}

/* NEXT PAGE */

function nextPage(){

document
.getElementById("page"+currentPage)
.classList.remove("active");

currentPage++;

if(currentPage <= totalPages){

document
.getElementById("page"+currentPage)
.classList.add("active");

updateProgress();

}

/* LETTER PAGE */

if(currentPage === 14){

typeLetter();

}

/* FINAL PAGE */

if(currentPage === 16){

createConfetti();

createFireworks();

}

}



/* PROGRESS BAR */

function updateProgress(){

let percent =
(currentPage / totalPages) * 100;

document
.getElementById("bar")
.style.width = percent + "%";

}

/* TYPEWRITER */

let i = 0;

function typeLetter(){

document.getElementById("letter").innerHTML = "";

i = 0;

function type(){

if(i < letterText.length){

document
.getElementById("letter")
.innerHTML += letterText.charAt(i);

i++;

setTimeout(type,40);

}

}

type();

}

/* HEARTS */

function createHearts(){

setInterval(()=>{

let heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML = "💖";

heart.style.left =
Math.random()*100 + "vw";

heart.style.fontSize =
(Math.random()*20+15)+"px";

heart.style.animationDuration =
(Math.random()*3+4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},7000);

},400);

}

/* BALLOONS */

function createBalloons(){

const area =
document.getElementById("balloons");

if(!area) return;

const balloons = ["🎈","🎈","🎈"];

for(let i=0;i<20;i++){

let balloon =
document.createElement("div");

balloon.classList.add("balloon");

balloon.innerHTML =
balloons[Math.floor(Math.random()*3)];

balloon.style.left =
Math.random()*100 + "%";

balloon.style.animationDuration =
(Math.random()*5+5)+"s";

balloon.style.fontSize =
(Math.random()*20+40)+"px";

area.appendChild(balloon);

}

}

/* CONFETTI */

function createConfetti(){

for(let i=0;i<150;i++){

let conf =
document.createElement("div");

conf.innerHTML = "🎊";

conf.style.position = "fixed";

conf.style.left =
Math.random()*100+"vw";

conf.style.top = "-50px";

conf.style.fontSize =
(Math.random()*20+20)+"px";

conf.style.zIndex = "9999";

document.body.appendChild(conf);

let pos = -50;

let fall = setInterval(()=>{

pos += 5;

conf.style.top =
pos + "px";

if(pos > window.innerHeight){

clearInterval(fall);

conf.remove();

}

},25);

}

}

/* FIREWORKS */

function createFireworks(){

setInterval(()=>{

let fire =
document.createElement("div");

fire.innerHTML = "✨";

fire.style.position = "fixed";

fire.style.left =
Math.random()*100 + "vw";

fire.style.top =
Math.random()*80 + "vh";

fire.style.fontSize =
(Math.random()*25+20)+"px";

fire.style.zIndex = "9999";

document.body.appendChild(fire);

setTimeout(()=>{

fire.remove();

},1000);

},150);

}