function startGame(){

let target = Math.floor(Math.random()*100)+1
let attempts = 0
let guessed = false

while(!guessed){

let guess = Number(prompt("Guess a number between 1 and 100"))
attempts++

if(guess === target){
console.log("Correct! The number was", target)
console.log("Attempts:", attempts)
guessed = true
}
else if(guess > target){
console.log("Too high")
}
else if(guess < target){
console.log("Too low")
}

}

}

startGame()