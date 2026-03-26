document.getElementById("generateBtn").onclick = function() {
    document.getElementById("number").textContent = Math.floor(Math.random()*100) + 1 ;
}

document.getElementById("resetBtn").onclick = function() {
    document.getElementById("number").textContent = number = 0;
}

let min = 1;
let max = 6;

document.getElementById("rollBtn").onclick = function() {
    document.getElementById("diceNumber").textContent = Math.floor(Math.random() * (max - min))+ min ;
} 

document.getElementById("riceResetBtn").onclick = function() {
    document.getElementById("diceNumber").textContent = diceNumber = 0;
}
