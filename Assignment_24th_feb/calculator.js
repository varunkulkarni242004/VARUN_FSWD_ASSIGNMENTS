let run = true

while(run){

let operation = prompt("Choose operation: +  -  *  /  %  or type exit")

if(operation === "exit"){
run = false
break
}

let a = Number(prompt("Enter first number"))
let b = Number(prompt("Enter second number"))

let result

switch(operation){
case "+":
result = a + b
break
case "-":
result = a - b
break
case "*":
result = a * b
break
case "/":
result = a / b
break
case "%":
result = a % b
break
default:
result = "Invalid operation"
}

console.log("Result:", result)

let again = prompt("Do you want to continue? yes / no")

if(again === "no"){
run = false
}

}