//^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ ASSIGNMENT 04 ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

//^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ LOOPS AND ARRAYS ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^ //

//--------------------------------- Part 01 --------------------------------- //

// var emptyArray = [[], [], []];  

//--------------------------------- Part 02 --------------------------------- //

// var matrix = [
//     [0, 1, 2, 3],
//     [0, 1, 2, 3],
//     [0, 1, 2, 3]
// ];
// console.log(matrix);


//--------------------------------- Part 03 --------------------------------- //

// for (var i = 1; i <= 10; i++) {
//   document.write(i + "<br>");
// }

//--------------------------------- Part 04 --------------------------------- //

// var tableNum = +prompt("Enter a number for multiplication Table...");

// var tableLen = +prompt("Enter the length of the multiplication table:");

// document.write("<h1>Multiplication Table of " + tableNum + "</h1>");

// for (var i = 1; i <= tableLen; i++) {
//     document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
// }

//--------------------------------- Part 05 --------------------------------- //

// var fruits = ["Apple", "Banana", "Mango", "Strawberry"];

// for (var i = 0; i < fruits.length; i++) {
//     console.log(fruits[i]);  
// };

//--------------------------------- Part 07 --------------------------------- //

//     var A = ["cake", "apple pie", "cookie", "chips", "patties"];

//    var userInput = prompt("Enter item to search:");

//     if (A.includes(userInput.toLowerCase())) {
//       alert(userInput + " is available in the list.");
//     } else {
//       alert("Sorry, " + userInput + " is not available in the list.");
//     }

//--------------------------------- Part 08 --------------------------------- //

// var A = [24, 53, 78, 91, 12];

// var largestNum = A[0]; 

// for (let i = 1; i < A.length; i++) {
//     if (A[i] > largestNum) {
//         largestNum = A[i];
//     }
// }
// console.log("The largest number is:", largestNum);

//--------------------------------- Part 09 --------------------------------- //

// var A = [24, 53, 78, 91, 12];

// var smallestNum = A[0]; 

// for (let i = 1; i < A.length; i++) {
//     if (A[i] < smallestNum) {
//         smallestNum = A[i]; 
//     }
// }
// console.log("The smallest number is:", smallestNum);

//--------------------------------- Part 10 --------------------------------- //

// for (var i = 1; i <= 100; i++ ) {
//     if (i % 5 === 0 ) {
//         console.log(i);
//     }
// }

//--------------------------------- Part 01 --------------------------------- //

    // var firstName = prompt("Enter your first name:");
    // var lastName = prompt("Enter your last name:");

    // var fullName = firstName + " " + lastName;

    // alert("Hello, " + fullName + "! Welcome.");

//--------------------------------- Part 02 --------------------------------- //

    var mobileModel = prompt("What is your favourite mobile phone model?");

    var inputLength = mobileModel.length;

    document.write("<h3>Your favourite mobile phone model is: " + mobileModel + "</h3>");
    document.write("<p>Length of input: " + inputLength + " characters</p>");

