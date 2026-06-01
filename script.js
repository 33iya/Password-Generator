// ELEMENTS

const passwordField =
document.getElementById("password");

const copyBtn =
document.getElementById("copyBtn");

const generateBtn =
document.getElementById("generateBtn");

const lengthSlider =
document.getElementById("length");

const lengthValue =
document.getElementById("lengthValue");

const strengthText =
document.getElementById("strengthText");

const strengthFill =
document.getElementById("strengthFill");

const historyList =
document.getElementById("historyList");

const toast =
document.getElementById("toast");

const themeBtn =
document.getElementById("themeBtn");

const clearHistoryBtn =
document.getElementById("clearHistory");

const downloadBtn =
document.getElementById("downloadBtn");

// CHARACTERS

const upper =
"ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const lower =
"abcdefghijklmnopqrstuvwxyz";

const numbers =
"0123456789";

const symbols =
"!@#$%^&*()_+?><:{}[]";

// RANGE VALUE

lengthSlider.addEventListener(
"input",
()=>{

lengthValue.textContent =
lengthSlider.value;

}
);

// PARTICLES

function createParticles(){

const particles =
document.getElementById(
"particles"
);

for(
let i=0;
i<60;
i++
){

let particle =
document.createElement("span");

particle.classList.add(
"particle"
);

let size =
Math.random()*6+2;

particle.style.width =
size+"px";

particle.style.height =
size+"px";

particle.style.left =
Math.random()*100+"%";

particle.style.animationDuration =
(8+Math.random()*12)+"s";

particle.style.animationDelay =
Math.random()*5+"s";

particles.appendChild(
particle
);

}
}

// PASSWORD GENERATOR

function generatePassword(){

let chars="";

if(
document.getElementById(
"uppercase"
).checked
)
chars += upper;

if(
document.getElementById(
"lowercase"
).checked
)
chars += lower;

if(
document.getElementById(
"numbers"
).checked
)
chars += numbers;

if(
document.getElementById(
"symbols"
).checked
)
chars += symbols;

if(chars===""){

alert(
"Please select at least one option"
);

return;
}

let password="";

for(
let i=0;
i<lengthSlider.value;
i++
){

password += chars.charAt(

Math.floor(
Math.random() *
chars.length
)

);

}

passwordField.value =
password;

checkStrength(password);

saveHistory(password);
}

// STRENGTH CHECK

function checkStrength(password){

if(password.length < 8){

strengthText.textContent =
"Weak";

strengthFill.style.width =
"30%";

strengthFill.style.background =
"#ef4444";

}

else if(password.length < 12){

strengthText.textContent =
"Medium";

strengthFill.style.width =
"65%";

strengthFill.style.background =
"#f59e0b";

}

else{

strengthText.textContent =
"Strong";

strengthFill.style.width =
"100%";

strengthFill.style.background =
"#22c55e";
}
}

// COPY PASSWORD

copyBtn.addEventListener(
"click",
()=>{

if(
passwordField.value === ""
)
return;

navigator.clipboard.writeText(
passwordField.value
);

toast.classList.add(
"show"
);

setTimeout(()=>{

toast.classList.remove(
"show"
);

},2000);

}
);

// SAVE HISTORY

function saveHistory(password){

let history =
JSON.parse(

localStorage.getItem(
"passwordHistory"
)

) || [];

history.unshift(password);

history = history.slice(
0,
10
);

localStorage.setItem(

"passwordHistory",

JSON.stringify(history)

);

loadHistory();
}

// LOAD HISTORY

function loadHistory(){

historyList.innerHTML="";

let history =
JSON.parse(

localStorage.getItem(
"passwordHistory"
)

) || [];

history.forEach(password=>{

let li =
document.createElement(
"li"
);

li.textContent =
password;

historyList.appendChild(
li
);

});
}

// CLEAR HISTORY

clearHistoryBtn.addEventListener(
"click",
()=>{

localStorage.removeItem(
"passwordHistory"
);

loadHistory();

}
);

// THEME TOGGLE

themeBtn.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light-mode"
);

}
);

// CSV DOWNLOAD

downloadBtn.addEventListener(
"click",
()=>{

let history =
JSON.parse(

localStorage.getItem(
"passwordHistory"
)

) || [];

if(history.length===0){

alert(
"No history available"
);

return;
}

let csvContent =
history.join("\n");

let blob =
new Blob(

[csvContent],

{
type:"text/csv"
}

);

let url =
URL.createObjectURL(
blob
);

let a =
document.createElement(
"a"
);

a.href = url;

a.download =
"password-history.csv";

document.body.appendChild(
a
);

a.click();

document.body.removeChild(
a
);

URL.revokeObjectURL(
url
);

}
);

// BUTTON

generateBtn.addEventListener(
"click",
generatePassword
);

// START

createParticles();

loadHistory();

generatePassword();