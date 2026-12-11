// ================================================
// SECTION 1: WHAT IS AN ERROR?
// ================================================ 

// Q1.
// Output:
// Start
// ReferenceError: studentName is not defined "End" will not be printed because the program stops at the error.


// Q2. 
// An error is a problem in a program that prevents it from running correctly. Programmers must learn debugging to identify, understand and fix errors in their code.


// Q3.

console.log("Application started");
console.log(score);
console.log("Application ended");

// Output:
// Application started
// ReferenceError: score is not defined
// Application ended will not be printed.


// Q4.

let myName = "Aarav";

// Wrong version
// console.log(myname);

// Error:
// ReferenceError: myname is not defined

// Correct version
console.log(myName);

// Output:
// Aarav


// Q5.

// Wrong version
// displayResult();

// Error:
// ReferenceError: displayResult is not defined

// Correct version
function displayResult() {
    console.log("Result displayed successfully");
}

displayResult();

// Output:
// Result displayed successfully

// ================================================
// SECTION 2: TYPES OF ERRORS
// ================================================ 

// Q1.

let a = 10;
let b = 20;
let average = a + b / 2;

console.log(average);

// Output:
// 20

// Explanation:
// Division happens before addition.
// 10 + (20 / 2) = 20


// Q2.

// 1. Syntax Error:
// Occurs when JavaScript grammar rules are violated.
// Example:
// let x = 10;

// 2. Runtime Error:
// Occurs while the program is executing.
// Example:
// console.log(undefinedVariable);

// 3. Logical Error:
// Program runs but produces an incorrect result.
// Example:
// let result = 10 + 20 / 2;
// Correct result for average should be (10 + 20) / 2.


// Q3.

// Syntax Error (run separately)
// let number = 10;
// console.log(number

// Error:
// SyntaxError: missing ) after argument list

// ReferenceError (run separately)
// console.log(studentAge);

// Error:
// ReferenceError: studentAge is not defined


// Q4.

// TypeError using null (run separately)
// let value = null;
// console.log(value.toString());

// Error:
// TypeError: Cannot read properties of null (reading 'toString')

// RangeError using toFixed()
// let number = 10.5;
// console.log(number.toFixed(200));

// Error:
// RangeError: toFixed() digits argument must be between 0 and 100


// Q5.

let numbers = [10, 20, 30, 40];

console.log("Wrong output:");

for (let i = 1; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Wrong output:
// 20
// 30
// 40

console.log("Correct output:");

for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}

// Correct output:
// 10
// 20
// 30
// 40

// ================================================
// SECTION 3: READING ERROR MESSAGES
// ================================================ 

// Q1.

// Error:
// Uncaught ReferenceError: discount is not defined
//     at script.js:9

// Error type: ReferenceError
// Problem: Variable discount is not declared.
// Line number: 9


// Q2.

// Reading the full error message helps us identify and fix problems quickly.

// Three important pieces of information:
// 1. Error type: Identifies the kind of error.
// 2. Error description: Explains what went wrong.
// 3. Location: Shows the file name and line number.


// Q3.

console.log(unknownVariable);

// Error:
// ReferenceError: unknownVariable is not defined

// Error type: ReferenceError
// Description: The variable is not declared.
// Location: The line containing console.log(unknownVariable).


// Q4.

let data = null;

// console.log(data.name);

// Error:
// TypeError: Cannot read properties of null (reading 'name')

// Explanation:
// TypeError: Type of error.
// Cannot read properties: Property access is not possible.
// null: The variable contains null.
// reading 'name': The property being accessed.


// Q5.

// Wrong version:
// let age = 18;
// console.log(userAge);

// Error:
// ReferenceError: userAge is not defined

// Correct version:
let age = 18;
console.log(age);

// Output:
// 18

// ================================================
// SECTION 4: TRY...CATCH (BASIC)
// ================================================

// Q1.

try {
    console.log(studentName);
    console.log("This line will not run");
} catch (error) {
    console.log("Something went wrong");
}

console.log("Program continues");

// Output:
// Something went wrong
// Program continues


// Q2.

// try...catch is used to handle errors without stopping the entire program.

// If an error occurs inside the try block, the remaining code inside try is skipped and the catch block executes.


// Q3.

try {
    console.log(username);
} catch (error) {
    console.log("Username is not defined");
}

// Output:
// Username is not defined


// Q4. 

let value = null;

try {
    value.toString();
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot read properties of null


// Q5.

try {
    let number = parseInt("Hello");

    if (Number.isNaN(number)) {
        throw new Error("Invalid number");
    }

    console.log(number);

} catch (error) {
    console.log("Please enter a valid number");
}

console.log("Program continues");

// Output:
// Please enter a valid number
// Program continues

// ================================================
// SECTION 5: TRY...CATCH...FINALLY
// ================================================

// Q1.

function test() {
    try {
        return "From try";
    } finally {
        console.log("Finally runs");
    }
}

console.log(test());

// Output:
// Finally runs
// From try


// Q2.

// The finally block always executes whether an error occurs or not.

// If return is used inside try, finally executes before the function returns its value.

// If an error is re-thrown in catch, finally still executes before the error continues outward.


// Q3.

function calculate() {
    try {
        return "Calculation completed";
    } finally {
        console.log("Cleanup done");
    }
}

console.log(calculate());

// Output:
// Cleanup done
// Calculation completed


// Q4.

try {
    throw new Error("Something went wrong");
} catch (error) {
    console.log("Error caught");
    throw error;
} finally {
    console.log("Finally block executed");
}

// Output:
// Error caught
// Finally block executed
// Uncaught Error: Something went wrong


// Q5.

console.log("Task started");

try {
    throw new Error("Task failed");
} catch (error) {
    console.log("Error caught:", error.message);
} finally {
    console.log("Task finished");
}

// Output:
// Task started
// Error caught: Task failed
// Task finished

// ================================================
// SECTION 6: THROW – CREATING YOUR OWN ERRORS
// ================================================

// Q1.

try {
    throw "Invalid input";
} catch (error) {
    console.log("Caught:", error);
}

// Output:
// Caught: Invalid input


// Q2.

// The throw keyword is used to create and generate custom errors when a particular condition is not met.

// It is useful for validating user input and preventing invalid operations.


// Q3.

try {
    let marks = parseInt("ABC");

    if (Number.isNaN(marks)) {
        throw new Error("Invalid marks");
    }

    console.log(marks);

} catch (error) {
    console.log(error.message);
}

// Output:
// Invalid marks


// Q4.

function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }

    return a / b;
}

try {
    console.log(divide(10, 0));
} catch (error) {
    console.log(error.message);
}

// Output:
// Cannot divide by zero


// Q5.

function checkAge(age) {
    if (age < 0 || age > 120) {
        throw new Error("Invalid age");
    }

    console.log("Valid age:", age);
}

try {
    checkAge(-5);
} catch (error) {
    console.log(error.message);
}

try {
    checkAge(150);
} catch (error) {
    console.log(error.message);
}

// Output:
// Invalid age
// Invalid age

// ================================================
// SECTION 7: THE ERROR OBJECT
// ================================================

// Q1.

try {
    console.log(x);
} catch (e) {
    console.log(e.name);
    console.log(e.message);
}

// Output:
// ReferenceError
// x is not defined


// Q2.

// 1. name: Specifies the type or name of the error.
// 2. message: Describes what went wrong.
// 3. stack: Shows the error location and call history.


// Q3.

try {
    console.log(undefinedVariable);
} catch (error) {
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);
}

// Output:
// Error name: ReferenceError
// Error message: undefinedVariable is not defined


// Q4.

try {
    let number = 10.5;
    console.log(number.toFixed(200));
} catch (error) {
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);
}

// Output:
// Error name: RangeError
// Error message: toFixed() digits argument must be between 0 and 100


// Q5.

// ReferenceError
try {
    console.log(student);
} catch (error) {
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);
}

// Output:
// Error name: ReferenceError
// Error message: student is not defined


// TypeError
try {
    let value = null;
    value.toString();
} catch (error) {
    console.log("Error name:", error.name);
    console.log("Error message:", error.message);
}

// Output:
// Error name: TypeError
// Error message: Cannot read properties of null (reading 'toString')

// ================================================
// SECTION 8: DEBUGGING TECHNIQUES
// ================================================

// Q1.

console.log("Total calculated");
console.warn("Value is missing");
console.error("Calculation failed");

// Output:
// Total calculated
// Value is missing (warning)
// Calculation failed (error)


// Q2.

// console.log():
// Displays normal information in the console.

// console.warn():
// Displays warning messages for possible problems.

// console.error():
// Displays error messages for serious problems.

// debugger:
// Pauses program execution when Developer Tools are open, allowing the programmer to inspect variables.


// Q3.

let num1 = 45;
let num2 = 55;
let num3 = 65;

console.log("First number:", num1);
console.log("Second number:", num2);

let total = num1 + num2;

console.log("Total after adding first two:", total);

total = total + num3;

console.log("Final total:", total);

// Output:
// First number: 45
// Second number: 55
// Total after adding first two: 100
// Final total: 165


// Q4.

let username = "";
let marks = -10;

if (username === "") {
    console.warn("Warning: Username is missing");
}

if (marks < 0) {
    console.error("Error: Marks cannot be negative");
}

// Output:
// Warning: Username is missing
// Error: Marks cannot be negative


// Q5.

function calculateTotal() {
    let price = 100;
    let quantity = 5;

    debugger;

    let total = price * quantity;

    console.log("Total:", total);
}

calculateTotal();

// Steps to use Chrome DevTools:
// 1. Open the webpage in Google Chrome.
// 2. Right-click and select Inspect.
// 3. Open the Sources tab.
// 4. Run the JavaScript program.
// 5. Execution pauses at the debugger statement.
// 6. Inspect the variables price and quantity.
// 7. Use the Resume button to continue execution.

// Output:
// Total: 500

// ================================================
// SECTION 9: COMMON BEGINNER MISTAKES
// ================================================

// Q1.

let userName = "Aarav";
console.log(username);

// Error:
// ReferenceError: username is not defined
// JavaScript is case-sensitive.


// Q2.

// 1. Spelling mistakes in variable names:
//    Cause ReferenceError.

// 2. Missing brackets:
//    Cause SyntaxError.

// 3. Incorrect capitalization:
//    JavaScript is case-sensitive.

// 4. Incorrect loop conditions:
//    May skip elements or create infinite loops.

// 5. Using undeclared variables:
//    Causes ReferenceError.

// 6. Incorrect operators:
//    May produce logical errors.

// 7. Accessing properties of null:
//    Causes TypeError.


// Q3.

let firstName = "Aarav";

// Correct spelling
console.log(firstName);

// Output:
// Aarav


// Q4.

let scores = [70, 80, 90];

console.log("Wrong version:");

for (let i = 1; i <= scores.length; i++) {
    console.log(scores[i]);
}

// Wrong output:
// 80
// 90
// undefined

console.log("Correct version:");

for (let i = 0; i < scores.length; i++) {
    console.log(scores[i]);
}

// Correct output:
// 70
// 80
// 90


// Q5.

// Broken version:
// let studentName = "Aarav";
// console.log(studentname
//
// Mistakes:
// 1. Wrong variable spelling: studentname.
// 2. Missing closing parenthesis.

// Corrected version:

let studentName = "Aarav";
console.log(studentName);

// Output:
// Aarav

// ================================================
// SECTION 10: DEBUGGING STRATEGY & BEST PRACTICES
// ================================================

// Q1.

// Read the complete error message in the console
// and identify the error type, description and line number.


// Q2.

// 1. Identify the error:
//    Read the error message carefully.

// 2. Locate the error:
//    Find the file and line number mentioned.

// 3. Understand the cause:
//    Check variables, functions and conditions.

// 4. Fix the error:
//    Correct the mistake in the code.

// 5. Test the program:
//    Run the program again to confirm the error is fixed.


// Q3.

// Broken version:
// console.log(totalMarks);

// Error:
// ReferenceError: totalMarks is not defined

// Debugging approach:
// The variable is being used before declaration.
// Declare and initialize the variable first.

// Corrected version:

let totalMarks = 450;
console.log(totalMarks);

// Output:
// 450


// Q4.

function validateMarks(marks) {
    if (marks < 0 || marks > 100) {
        throw new Error("Marks must be between 0 and 100");
    }

    console.log("Valid marks:", marks);
}

try {
    validateMarks(120);
} catch (error) {
    console.log("Error:", error.message);
}

// Output:
// Error: Marks must be between 0 and 100


// Q5.

let age = 14;

try {
    if (age < 16 || age > 60) {
        throw new Error("Age must be between 16 and 60");
    }

    console.log("Valid age:", age);

} catch (error) {
    console.error("Error:", error.message);

} finally {
    console.log("Process finished");
}

// Output:
// Error: Age must be between 16 and 60
// Process finished
