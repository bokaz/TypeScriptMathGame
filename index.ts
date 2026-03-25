import { error } from "console";
import * as readline from "readline";

const rl: readline.Interface = readline.createInterface({
input: process.stdin,
output: process.stdout
});

function askQuestion(question: string): Promise<string> {
return new Promise((resolve: (value: string) => void) => {
rl.question(question, resolve);
});
}


async function startGameTwo(): Promise<void> {
let user1: string = await askQuestion("P1: what is your name?");
let user2: string = await askQuestion("P2: what is your name?");
let currentPlayer:boolean = false;
let correctAnswers: number = 0;

while (correctAnswers < 10) {

let num1: number = Math.floor(Math.random() * 20) + 1;
let num2: number = Math.floor(Math.random() * 20) + 1;

let operation: string = Math.random() < 0.5 ? "+" : "*";

let correct: number;

if (operation === "+") {
correct = num1 + num2;
} else {
correct = num1 * num2;
}
if(!currentPlayer){
        console.log("player 1 Answer");
    }else{
        console.log("player2 Answer ");
    }
console.log(`What is ${num1} ${operation} ${num2} ?`);

let start: number = Date.now();

let answer: string = await Promise.race([
askQuestion("Your answer: "),
new Promise<string>((resolve) =>
setTimeout((): void => resolve("TIMEOUT"), 30000)
)
]);

let end: number = Date.now();

let timeTaken: number = (end - start) / 1000;

if (answer === "TIMEOUT") {

console.log("Time is up!");
console.log(`You answered ${correctAnswers} questions correctly`);
process.exit();

}

if (Number(answer) !== correct) {
    if(!currentPlayer){
        console.log("player 1 lost");
    }else{
        console.log("player2 lost ");
    }
console.log("Wrong answer!");
console.log(`You answered ${correctAnswers} questions correctly`);
process.exit();

}

console.log(`Correct! Time taken: ${timeTaken} seconds`);

correctAnswers++;
currentPlayer = !currentPlayer;
}

console.log("Congratulations! You answered all 10 questions correctly!");

rl.close();

}
async function startGameOne(): Promise<void> {

let correctAnswers: number = 0;

while (correctAnswers < 10) {

let num1: number = Math.floor(Math.random() * 20) + 1;
let num2: number = Math.floor(Math.random() * 20) + 1;

let operation: string = Math.random() < 0.5 ? "+" : "*";

let correct: number;

if (operation === "+") {
correct = num1 + num2;
} else {
correct = num1 * num2;
}

console.log(`What is ${num1} ${operation} ${num2} ?`);

let start: number = Date.now();

let answer: string = await Promise.race([
askQuestion("Your answer: "),
new Promise<string>((resolve) =>
setTimeout((): void => resolve("TIMEOUT"), 30000)
)
]);

let end: number = Date.now();

let timeTaken: number = (end - start) / 1000;

if (answer === "TIMEOUT") {

console.log("Time is up!");
console.log(`You answered ${correctAnswers} questions correctly`);
process.exit();

}

if (Number(answer) !== correct) {

console.log("Wrong answer!");
console.log(`You answered ${correctAnswers} questions correctly`);
process.exit();

}

console.log(`Correct! Time taken: ${timeTaken} seconds`);

correctAnswers++;

}

console.log("Congratulations! You answered all 10 questions correctly!");

rl.close();

}

async function start(): Promise<void> {
    while(true){
        const game: string = await askQuestion("If You Want To Play Alone Press 1 Else Press 2 ");

        if (game === "1") {
            startGameOne();
        } 
        else if (game === "2") {
            startGameTwo();
        }
        else {
            console.log("Invalid input! Please enter 1 or 2.");
        }
    }
}
start();