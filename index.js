"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline = __importStar(require("readline"));
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
function askQuestion(question) {
    return new Promise((resolve) => {
        rl.question(question, resolve);
    });
}
function startGameTwo() {
    return __awaiter(this, void 0, void 0, function* () {
        let user1 = yield askQuestion("P1: what is your name?");
        let user2 = yield askQuestion("P2: what is your name?");
        let currentPlayer = false;
        let correctAnswers = 0;
        while (correctAnswers < 10) {
            let num1 = Math.floor(Math.random() * 20) + 1;
            let num2 = Math.floor(Math.random() * 20) + 1;
            let operation = Math.random() < 0.5 ? "+" : "*";
            let correct;
            if (operation === "+") {
                correct = num1 + num2;
            }
            else {
                correct = num1 * num2;
            }
            if (!currentPlayer) {
                console.log("player 1 Answer");
            }
            else {
                console.log("player2 Answer ");
            }
            console.log(`What is ${num1} ${operation} ${num2} ?`);
            let start = Date.now();
            let answer = yield Promise.race([
                askQuestion("Your answer: "),
                new Promise((resolve) => setTimeout(() => resolve("TIMEOUT"), 30000))
            ]);
            let end = Date.now();
            let timeTaken = (end - start) / 1000;
            if (answer === "TIMEOUT") {
                console.log("Time is up!");
                console.log(`You answered ${correctAnswers} questions correctly`);
                process.exit();
            }
            if (Number(answer) !== correct) {
                if (!currentPlayer) {
                    console.log("player 1 lost");
                }
                else {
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
    });
}
function startGameOne() {
    return __awaiter(this, void 0, void 0, function* () {
        let correctAnswers = 0;
        while (correctAnswers < 10) {
            let num1 = Math.floor(Math.random() * 20) + 1;
            let num2 = Math.floor(Math.random() * 20) + 1;
            let operation = Math.random() < 0.5 ? "+" : "*";
            let correct;
            if (operation === "+") {
                correct = num1 + num2;
            }
            else {
                correct = num1 * num2;
            }
            console.log(`What is ${num1} ${operation} ${num2} ?`);
            let start = Date.now();
            let answer = yield Promise.race([
                askQuestion("Your answer: "),
                new Promise((resolve) => setTimeout(() => resolve("TIMEOUT"), 30000))
            ]);
            let end = Date.now();
            let timeTaken = (end - start) / 1000;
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
    });
}
function start() {
    return __awaiter(this, void 0, void 0, function* () {
        while (true) {
            const game = yield askQuestion("If You Want To Play Alone Press 1 Else Press 2 ");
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
    });
}
start();
