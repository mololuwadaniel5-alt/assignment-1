function filterWords(){

let text = document.getElementById("inputText").value;

let badWords = [
"stupid",
"fuck",
"shit",
"bitch",
"damn",
"idiot"
];

let result = text;

for(let i = 0; i < badWords.length; i++){

let word = badWords[i];

let regex = new RegExp(word, "gi");

result = result.replace(regex, "******");

}

document.getElementById("outputText").innerText = result;

}

function clearText(){

document.getElementById("inputText").value = "";
document.getElementById("outputText").innerText = "";

}