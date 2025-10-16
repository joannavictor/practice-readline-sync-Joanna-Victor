const readline = require('readline-sync');

// 1. Prompt for user's name and greeting
const name = readline.question("What is your name? ");
console.log(`Hello, ${name}! Welcome to the Launchcode Javascript Quiz.`);

// 2. Ask 5 questions
const answer1 = readline.question("1. What is the data type of the value: true? ");
const answer2 = readline.question("2. What keyword is used to declare a variable in JavaScript? ");
const answer3 = readline.question("3. What will be the result of 5 + '5'? ");
const answer4 = readline.question("4. What is the output of typeof null in JavaScript? ");
const answer5 = readline.questionInt("5. What is 10 divided by 2? "); // Number-based question

// 3. Print the answers back to the user
console.log("\nThank You for your answers, Please find your answers just told for reference:");
console.log(`1. Data type of true: ${answer1}`);
console.log(`2. Variable declaration keyword: ${answer2}`);
console.log(`3. Result of 5 + '5': ${answer3}`);
console.log(`4. Type of null: ${answer4}`);
console.log(`5. 10 divided by 2: ${answer5}`);

