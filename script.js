const hrs = document.querySelector("#hrs");
const mins = document.querySelector("#mins");
const sec = document.querySelector("#sec");
const ampm = document.querySelector("#ampm");

function runclock(){

let time = new Date();

let h = time.getHours();
let m = time.getMinutes();
let s = time.getSeconds();

let txt = "AM";

if(h >= 12){
txt = "PM";
}

if(h > 12){
h = h - 12;
}

if(h == 0){
h = 12;
}

h = h < 10 ? "0" + h : h;
m = m < 10 ? "0" + m : m;
s = s < 10 ? "0" + s : s;

hrs.innerHTML = h;
mins.innerHTML = m;
sec.innerHTML = s;
ampm.innerHTML = txt;

}

setInterval(runclock,1000);
runclock();