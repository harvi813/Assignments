// ============================================================
// SECTION 1: WHAT ARE ARROW FUNCTIONS?
// ============================================================

// Q1. Predict the output
const greet = () => {
    console.log("Hello Students!");
};

greet();


// Q2. Debug the code
// Incorrect: function welcome = () => {}

// Correct:
const welcome = () => {
    console.log("Welcome to JavaScript");
};

welcome();


// Q3. What is an arrow function?
/*
An arrow function is a shorter way of writing a function in JavaScript.

Normal function:
function greet() {
    console.log("Hello");
}

Arrow function:
const greet = () => {
    console.log("Hello");
};

Difference:
- Arrow functions use the => symbol.
- They can be written more concisely.
- Arrow functions do not have their own this or arguments.
*/


// Q4. Create an arrow function named sayHello
const sayHello = () => {
    console.log("Hello Students!");
};

sayHello();


// Q5. Convert normal function into arrow function
const introduce = () => {
    console.log("I am learning arrow functions");
};

introduce();


// ============================================================
// SECTION 2: ARROW FUNCTION SYNTAX
// ============================================================

// Q1. Predict the output
const add = (a, b) => {
    console.log(a + b);
};

add(15, 25);

// Q2. Debug the code
// Incorrect: const multiply = a, b => {}
// Both parameters must be inside parentheses.

const multiply = (a, b) => {
    console.log(a * b);
};

multiply(4, 5);


// Q3. Basic syntax of an arrow function
/*
const add = (a, b) => {
    console.log(a + b);
};

const:
Declares the function variable.

(a, b):
Parameters accepted by the function.

=>:
Arrow symbol that separates parameters from the function body.

{}:
Contains the statements executed when the function is called.
*/


// Q4. Arrow function to subtract two numbers
const subtract = (a, b) => {
    console.log(a - b);
};

subtract(20, 8);


// Q5. Arrow function to add three numbers
const addThree = (a, b, c) => {
    console.log(a + b + c);
};

addThree(10, 20, 30);


// ============================================================
// SECTION 3: ARROW FUNCTIONS WITH DIFFERENT PARAMETERS
// ============================================================

// Q1. Predict the output
const square = num => {
    console.log(num * num);
};

square(6);


// Q2. Debug the code
// Incorrect: const greet = name {}
// Correct syntax requires =>.

const greetName = name => {
    console.log("Hello " + name);
};

greetName("Rahul");


// Q3. When are parentheses optional?
/*
Parentheses are optional when an arrow function has exactly
one parameter.

Example:
const square = num => num * num;

Parentheses are compulsory when:
- There are no parameters.
- There are two or more parameters.
- Destructuring or other parameter syntax requires them.

Examples:
const greet = () => console.log("Hello");

const add = (a, b) => a + b;
*/


// Q4. Arrow function without parameters
const learning = () => {
    console.log("Learning JavaScript is fun!");
};

learning();


// Q5. Three arrow functions

const sayWelcome = () => {
    console.log("Welcome!");
};

sayWelcome();

const cube = num => {
    console.log(num * num * num);
};

cube(3);

const product = (a, b) => {
    console.log(a * b);
};

product(5, 4);


// ============================================================
// SECTION 4: ARROW FUNCTIONS WITH RETURN
// ============================================================

// Q1. Predict the output
const multiplyNumbers = (a, b) => {
    return a * b;
};

console.log(multiplyNumbers(7, 8));


// Q2. Debug the code
// Incorrect: Missing return keyword.

const divide = (a, b) => {
    return a / b;
};

console.log(divide(20, 5));


// Q3. Purpose of return
/*
The return keyword sends a value back from a function.

If we use curly braces {}, we generally need to write return
explicitly when we want to return a value.

Without return, the function returns undefined.

Example:
const add = (a, b) => {
    a + b;
};

console.log(add(5, 10)); // undefined
*/


// Q4. Arrow function that returns square
const findSquare = num => {
    return num * num;
};

console.log(findSquare(5));


// Q5. Return Pass or Fail
const checkResult = marks => {
    if (marks >= 40) {
        return "Pass";
    } else {
        return "Fail";
    }
};

console.log(checkResult(75));
console.log(checkResult(30));


// ============================================================
// SECTION 5: IMPLICIT RETURN (SHORT ARROW FUNCTION)
// ============================================================

// Q1. Predict the output
const double = num => num * 2;

console.log(double(12));


// Q2. Debug the code
// Incorrect: return cannot be used directly in an expression body.

const addNumbers = (a, b) => a + b;

console.log(addNumbers(10, 15));


// Q3. What is implicit return?
/*
Implicit return means returning a value without writing the
return keyword.

It works when the function body is a single expression
without curly braces.

Implicit return:
const square = num => num * num;

Explicit return:
const square = num => {
    return num * num;
};
*/


// Q4. Convert to implicit return
const findSquareShort = num => num * num;

console.log(findSquareShort(6));


// Q5. Arrow function to calculate average
const average = (a, b) => (a + b) / 2;

console.log(average(10, 20));


// ============================================================
// SECTION 6: RETURNING AN OBJECT IN ARROW FUNCTIONS
// ============================================================

// Q1. Predict the output
const getStudent = () => ({
    name: "Rahul",
    age: 20
});

console.log(getStudent());


// Q2. Debug the code
// Incorrect: Object is not returned.
// Curly braces are interpreted as the function body.

const getStudentDetails = () => ({
    name: "Rahul",
    age: 20
});

console.log(getStudentDetails());


// Q3. Why wrap an object in parentheses?
/*
Parentheses tell JavaScript that the curly braces represent
an object expression rather than the function body.

Example:
const getUser = () => ({
    name: "Rahul"
});

Without parentheses, JavaScript interprets the curly braces
as the function body.
*/


// Q4. Create a book object
const createBook = () => ({
    title: "Atomic Habits",
    author: "James Clear"
});

console.log(createBook());


// Q5. Convert normal function into arrow function
const getUser = () => ({
    id: 101,
    name: "Krishna"
});

console.log(getUser());


// ============================================================
// SECTION 7: ARROW FUNCTIONS WITH DEFAULT PARAMETERS
// ============================================================

// Q1. Predict the output
const greetUser = (name = "Guest") => {
    console.log("Hello " + name);
};

greetUser();
greetUser("Arjun");

// Q2. Debug the code
// Incorrect: Missing => symbol.

const greetDefault = (name = "Guest") => {
    console.log("Hello " + name);
};

greetDefault();


// Q3. What are default parameters?
/*
Default parameters provide a predefined value to a parameter
when the function is called without an argument for it,
or when undefined is passed.

Example:
const greet = (name = "Guest") => {
    console.log("Hello " + name);
};

greet();           // Hello Guest
greet("Arjun");    // Hello Arjun
*/


// Q4. Welcome function with default parameter
const welcomeStudent = (name = "Student") => {
    console.log("Welcome, " + name + "!");
};

welcomeStudent();
welcomeStudent("Rahul");


// Q5. Add two numbers with default parameter
const addWithDefault = (a, b = 10) => a + b;

console.log(addWithDefault(5));
console.log(addWithDefault(5, 20));


// ============================================================
// SECTION 8: ARROW FUNCTIONS WITH ARRAY METHODS
// ============================================================


// ------------------------------------------------------------
// A. forEach()
// ------------------------------------------------------------

// A1. Predict the output
const numbers1 = [10, 20, 30, 40];

numbers1.forEach(num => {
    console.log(num);
});


// A2. Debug the code
// Incorrect: Missing => after num.

const numbers2 = [5, 10, 15];

numbers2.forEach(num => {
    console.log(num * 2);
});


// A3. Purpose of forEach()
/*
forEach() executes a callback function once for every element
in an array.

It is mainly used to perform an action for each element.

It does NOT return a new array.
Its return value is always undefined.
*/


// A4. Print each fruit
const fruits = ["Apple", "Banana", "Mango"];

fruits.forEach(fruit => {
    console.log(fruit);
});

// A5. Print the square of every number
const numbers3 = [2, 4, 6, 8];

numbers3.forEach(num => {
    console.log(num * num);
});


// A6. Print student names and marks
const students1 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

students1.forEach(student => {
    console.log(student.name + " scored " + student.marks + " marks");
});


// A7. Calculate total price of each product
const cart1 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 }
    ]
};

cart1.items.forEach(item => {
    console.log(item.product + ": " + item.price * item.quantity);
});


// ------------------------------------------------------------
// B. map()
// ------------------------------------------------------------

// B1. Predict the output
const numbers4 = [1, 2, 3, 4];

const squares = numbers4.map(num => num * num);

console.log(squares);


// B2. Debug the code
// Incorrect: Missing return inside curly braces.

const numbers5 = [10, 20, 30];

const result1 = numbers5.map(num => {
    return num + 5;
});

console.log(result1);


// B3. Difference between map() and forEach()
/*
forEach():
- Executes a callback for each array element.
- Does not create a new array.
- Returns undefined.

map():
- Executes a callback for each array element.
- Creates and returns a new array.
- The new array contains the callback's returned values.
*/


// B4. Increase every number by 10
const numbers6 = [5, 10, 15, 20];

const increased = numbers6.map(num => num + 10);

console.log(increased);


// B5. Convert names into uppercase
const names = ["rahul", "krishna", "arjun"];

const upperNames = names.map(name => name.toUpperCase());

console.log(upperNames);


// B6. Convert movie titles into uppercase
const movies1 = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const movieTitles = movies1.map(movie => movie.title.toUpperCase());

console.log(movieTitles);


// B7. Add 5 bonus marks to every student
const students2 = [
    { name: "Jenil", marks: 85 },
    { name: "Krishna", marks: 92 },
    { name: "Arjun", marks: 78 },
    { name: "Rahul", marks: 95 }
];

const updatedStudents = students2.map(student => ({
    name: student.name,
    updatedMarks: student.marks + 5
}));

console.log(updatedStudents);

// ------------------------------------------------------------
// C. filter()
// ------------------------------------------------------------

// C1. Predict the output
const numbers7 = [10, 15, 20, 25, 30];

const result2 = numbers7.filter(num => num >= 20);

console.log(result2);


// C2. Debug the code
// Incorrect: Missing return inside curly braces.

const numbers8 = [5, 12, 18, 7, 25];

const result3 = numbers8.filter(num => {
    return num > 10;
});

console.log(result3);


// C3. Purpose of filter()
/*
filter() checks every element using a condition.

It returns a NEW array containing only those elements
for which the condition returns true.

The original array is not modified by filter().
*/


// C4. Get all even numbers
const numbers9 = [11, 14, 17, 20, 23, 26];

const evenNumbers = numbers9.filter(num => num % 2 === 0);

console.log(evenNumbers);


// C5. Select marks greater than 80
const marks = [75, 88, 92, 60, 85, 70];

const selectedMarks = marks.filter(mark => mark > 80);

console.log(selectedMarks);


// C6. Get movies with rating 8.5 or higher
const movies2 = [
    { title: "Inception", rating: 8.8 },
    { title: "Interstellar", rating: 8.6 },
    { title: "The Dark Knight", rating: 9.0 },
    { title: "Tenet", rating: 7.5 }
];

const selectedMovies = movies2.filter(movie => movie.rating >= 8.5);

console.log(selectedMovies);


// C7. Filter products with total price greater than 2000
const cart2 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

const expensiveItems = cart2.items.filter(item => {
    return item.price * item.quantity > 2000;
});

console.log(expensiveItems);


// ------------------------------------------------------------
// D. reduce()
// ------------------------------------------------------------

// D1. Predict the output
const fruits1 = ["Apple", "Banana", "Mango", "Apple", "Orange"];

const result4 = fruits1.reduce((acc, fruit) => {
    return acc + fruit + " ";
}, "");

console.log(result4);


// D2. Debug the code
// Incorrect: Missing return inside the callback.

const numbers10 = [5, 10, 15, 20];

const total = numbers10.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);


// D3. Purpose of reduce()
/*
reduce() processes all array elements and combines them into
one final result.

It takes a callback function and an optional initial value.

Parameters:
- acc: Accumulator that stores the running result.
- num: Current array element.
- 0: Initial value of the accumulator.

It can return a number, string, object, array, or another value.
*/


// D4. Count the frequency of each character
const str = "CodingGita";

const frequency = str.split("").reduce((acc, char) => {
    if (acc[char]) {
        acc[char]++;
    } else {
        acc[char] = 1;
    }

    return acc;
}, {});

Object.entries(frequency).forEach(([char, count]) => {
    console.log(char + " : " + count);
});


// D5. Calculate the product of all numbers
const numbers11 = [2, 3, 4, 5];

const productResult = numbers11.reduce((acc, num) => {
    return acc * num;
}, 1);

console.log(productResult);


// D6. Calculate total cart amount
const cart3 = {
    id: 101,
    items: [
        { product: "Laptop", price: 45000, quantity: 1 },
        { product: "Mouse", price: 800, quantity: 2 },
        { product: "Keyboard", price: 1500, quantity: 1 },
        { product: "Headphones", price: 2500, quantity: 1 }
    ]
};

const cartTotal = cart3.items.reduce((total, item) => {
    return total + item.price * item.quantity;
}, 0);

console.log(cartTotal);


// D7. Group movies by release year
const data = {
    movies: [
        { name: "Dangal", rating: 8.3, yearOfRelease: 2016 },
        { name: "Inception", rating: 8.8, yearOfRelease: 2010 },
        { name: "3 Idiots", rating: 8.4, yearOfRelease: 2009 },
        { name: "Interstellar", rating: 8.7, yearOfRelease: 2014 },
        { name: "Avatar", rating: 7.9, yearOfRelease: 2009 }
    ]
};

const groupedMovies = data.movies.reduce((acc, movie) => {

    const year = movie.yearOfRelease;

    if (!acc[year]) {
        acc[year] = [];
    }

    acc[year].push(movie.name);

    return acc;

}, {});

Object.entries(groupedMovies).forEach(([year, movieNames]) => {
    console.log(year + " : " + movieNames.join(", "));
});

