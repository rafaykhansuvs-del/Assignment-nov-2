// ANSWER---1 //

// let num = parseInt(prompt("Enter a Number:"));

// if (num > 0) {
//     console.log("The Number Is Positive");
// } else if (num < 0) {
//     console.log("The Number Is Negative");
// } else {
//     console.log("The Number Is Zero");
// }


// ANSWER---2 //

// let a = parseInt(prompt("Enter First Number:"));
// let b = parseInt(prompt("Enter Second Number:"));
// let c = parseInt(prompt("Enter Third Number:"));

// let largest;

// if (a >= b && a >= c) {
//     largest = a;
// } else if (b >= a && b >= c) {
//     largest = b;
// } else {
//     largest = c;
// }

// console.log("The largest number is: " + largest);


// ANSWER---3 //

// let days = parseInt(prompt("Enter a number (1-7):"));

// switch (days) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Please enter number 1-and-7");
// }


// ANSWER---4 //

// for (let i = 1; i <= 10; i++) {
//     console.log(i);
// }


// ANSWER---5 //

// let i = 1;
// while (i <= 40) {
//     if (i % 4 === 0) {
//         console.log(i);
//     }
//     i++;
// }
// Answer6 //
// function checkEvenOdd(num) {
//     if (num % 2 === 0) {
//         return "Even";
//     } else {
//         return "Odd";
//     }
// }
// console.log(checkEvenOdd(7)); 
// console.log(checkEvenOdd(9));  


// ANSWER---7 //

// function add(a, b) {
//     return a + b;
// }
// console.log(add(5, 35));  // 40


// ANSWER---8 //

// const add = (a, b) => a + b;
// console.log(add(10, 50));  // 60


// ANSWER---9 //

// const square = (num) => num * num;
// console.log(square(4));  // 16
// console.log(square(9));  // 81

// ANSWER---10 //

// function factorial(n) {
//     if (n < 0) return "not defined for negative numbers";
//     if (n === 0 || n === 1) return 1;

//     let result = 1;
//     for (let i = 2; i <= n; i++) {
//         result *= i;
//     }
//     return result;
// }
// console.log(factorial(5));  // 120
// console.log(factorial(0));  // 1
// console.log(factorial(9));  // 5040