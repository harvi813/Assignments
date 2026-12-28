// ============================================================
// SECTION 1: INSERT VARIABLES (INTERPOLATION)
// ============================================================

// Q1. Purpose of ${} in template literals
/*
${} is used to insert variables or expressions inside
a template literal.

Example:
let name = "Rahul";
console.log(`Hello ${name}`);

*/


// Q2. Predict the output
let firstName = "Rahul";
let city = "Ahmedabad";

console.log(`My name is ${firstName} and I live in ${city}.`);


// Q3. Find and correct the error
let product = "Laptop";
let price = 45000;

let message = `The ${product} costs Rs. ${price}`;

console.log(message);


// Q4. Display student details
let studentName = "Priya";
let collegeName = "ABC College";
let semester = 2;

console.log(`My name is ${studentName}. I study at ${collegeName} in semester ${semester}.`);


// Q5. Display movie details
let movieName = "Inception";
let actor = "Leonardo DiCaprio";
let releaseYear = 2010;

console.log(`${movieName} stars ${actor} and was released in ${releaseYear}.`);



// Q6. Difference between the two statements
let name = "Amit";

console.log(`Hello ${name}`);
console.log(`Hello name`);

/*
Explanation:
${name} inserts the value stored in the variable name.
Without ${}, name is treated as ordinary text.
*/


// Q7. Calculate total purchase amount
let itemName = "notebooks";
let quantity = 3;
let itemPrice = 50;

let totalAmount = quantity * itemPrice;

console.log(`You purchased ${quantity} ${itemName} at Rs. ${itemPrice} each. Total amount: Rs. ${totalAmount}.`);


// ============================================================
// SECTION 2: INSERT EXPRESSIONS
// ============================================================

// Q1. What is an expression?
/*
An expression is a combination of values, variables, and
operators that produces a result.

Expressions can be written directly inside ${}.

Example:
let a = 10;
let b = 20;

console.log(`Sum: ${a + b}`);

*/


// Q2. Predict the output
let x = 15;
let y = 5;

console.log(`Addition: ${x + y}`);
console.log(`Division: ${x / y}`);
console.log(`Remainder: ${x % y}`);


// Q3. Predict the output
let a = 12;
let b = 8;

console.log(`Result: ${a + b * 2}`);
console.log(`Result: ${(a + b) * 2}`);

/*
Explanation:
Multiplication has higher precedence than addition.
Parentheses change the order of calculation.
*/


// Q4. Calculate area and perimeter of a rectangle
let length = 10;
let width = 5;

console.log(`Area: ${length * width}`);
console.log(`Perimeter: ${2 * (length + width)}`);


// Q5. Calculate simple interest
let principal = 10000;
let rate = 5;
let time = 2;

console.log(`Simple Interest: Rs. ${(principal * rate * time) / 100}`);


// Q6. Find and correct the error
let num1 = 20;
let num2 = 10;

console.log(`Average: ${(num1 + num2) / 2}`);


// Q7. Calculate average marks
let totalMarks = 425;
let totalSubjects = 5;

console.log(`You scored an average of ${totalMarks / totalSubjects} marks.`);


// ============================================================
// SECTION 3: MULTILINE STRINGS
// ============================================================

// Q1. What is a multiline string?
/*
A multiline string is a string that contains text across
multiple lines.

Template literals use backticks (`) and allow us to write
multiple lines without using escape sequences like \n.

Example:
let message = `
Hello
Welcome
Students
`;
*/


// Q2. Predict the output
let message = `
JavaScript
Python
Java
`;

console.log(message);


// Q3. Find and correct the error

let details = `Name: Riya
Age: 20
Course: B.Tech`;

console.log(details);

// Q4. Display employee details
let employeeName = "Karan";
let department = "Development";
let salary = 30000;

let employeeDetails = `
Employee Details
Name: ${employeeName}
Department: ${department}
Salary: ${salary}
`;

console.log(employeeDetails);


// Q5. Display restaurant menu
let restaurantMenu = `
RESTAURANT MENU
----------------
1. Pizza       - Rs. 250
2. Burger      - Rs. 120
3. Pasta       - Rs. 180
4. Sandwich    - Rs. 100
`;

console.log(restaurantMenu);


// Q6. Display university notice
let notice = `
IMPORTANT NOTICE
----------------
Examination starts from 15 January.
Students must carry their ID cards.
Report 30 minutes before the exam.
`;

console.log(notice);


// Q7. Create an invoice using template literals
let customerName = "Rahul";
let customerAddress = "Ahmedabad";
let invoiceProduct = "Notebook";
let invoiceQuantity = 3;
let invoicePrice = 50;

let invoiceTotal = invoiceQuantity * invoicePrice;

let invoice = `
INVOICE
------------------------
Customer Name: ${customerName}
Address: ${customerAddress}

Product: ${invoiceProduct}
Quantity: ${invoiceQuantity}
Price per item: Rs. ${invoicePrice}

Total Amount: Rs. ${invoiceTotal}
------------------------
Thank you for your purchase!
`;

console.log(invoice);


// ============================================================
// SECTION 4: HTML TEMPLATES
// ============================================================

// Q1. What are HTML templates?
/*
HTML templates are strings containing HTML elements.

Template literals make it easier to create dynamic HTML
because we can insert JavaScript variables and expressions
directly inside HTML using ${}.

Example:
let name = "Rahul";

let html = `
    <h2>${name}</h2>
`;

*/


// Q2. Predict the output
let product = "Smartphone";
let price = 25000;

let html = `
<div>
    <h2>${product}</h2>
    <p>Price: Rs. ${price}</p>
</div>
`;

console.log(html);



// Q3. Find and correct the mistake
let course = "Full Stack Development";
let duration = "6 Months";

let card = `
<div>
    <h2>${course}</h2>
    <p>${duration}</p>
</div>
`;

console.log(card);


// Q4. Create an HTML book card
let bookName = "Atomic Habits";
let author = "James Clear";
let bookPrice = 450;

let bookCard = `
<div class="book-card">
    <h2>${bookName}</h2>
    <p>Author: ${author}</p>
    <p>Price: Rs. ${bookPrice}</p>
</div>
`;

console.log(bookCard);


// Q5. Create a restaurant menu item
let dishName = "Paneer Pizza";
let category = "Italian";
let dishPrice = 250;

let menuItem = `
<div class="menu-item">
    <h2>${dishName}</h2>
    <p>Category: ${category}</p>
    <p>Price: Rs. ${dishPrice}</p>
</div>
`;

console.log(menuItem);


// Q6. Create an employee profile
let employeeName = "Karan Patel";
let designation = "Software Developer";
let department = "Engineering";
let experience = 3;

let employeeProfile = `
<div class="employee-profile">
    <h2>${employeeName}</h2>
    <p>Designation: <span>${designation}</span></p>
    <p>Department: <span>${department}</span></p>
    <p>Experience: <span>${experience} years</span></p>
</div>
`;

console.log(employeeProfile);


// Q7. Create a shopping product card
let productName = "Wireless Headphones";
let productPrice = 2000;
let discount = 20;
let stockStatus = "In Stock";

let productCard = `
<div class="product-card">
    <h2>${productName}</h2>
    <p>Original Price: Rs. ${productPrice}</p>
    <p>Discount: ${discount}%</p>
    <p>Discounted Price: Rs. ${productPrice - (productPrice * discount / 100)}</p>
    <p>Stock Status: ${stockStatus}</p>
</div>
`;

console.log(productCard);


// ============================================================
// SECTION 5: TERNARY OPERATOR INSIDE TEMPLATE LITERALS
// ============================================================

// Q1. Purpose of ternary operator inside ${}
/*
A ternary operator is a short way to write an if-else condition.

Syntax:
condition ? valueIfTrue : valueIfFalse

Example:
let age = 20;

console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);

*/


// Q2. Predict the output
let age = 17;

console.log(`Entry: ${age >= 18 ? "Allowed" : "Not Allowed"}`);


// Q3. Predict the output
let temperature = 38;

let weatherMessage = `Weather: ${
    temperature > 40 ? "Very Hot" :
    temperature >= 30 ? "Hot" : "Pleasant"
}`;

console.log(weatherMessage);


// Q4. Check account balance
let balance = 750;

console.log(`Status: ${balance >= 500 ? "Sufficient Balance" : "Low Balance"}`);


// Q5. Check exam eligibility
let attendance = 80;

console.log(`Result: ${attendance >= 75 ? "Eligible for Exam" : "Not Eligible"}`);


// Q6. Check whether a number is positive, negative, or zero
let number = -5;

console.log(`The number is ${
    number > 0 ? "Positive" :
    number < 0 ? "Negative" : "Zero"
}`);


// Q7. Display student result based on marks
let marks = 85;
let studentName = "Rahul";

console.log(`${studentName}'s Result: ${
    marks >= 90 ? "Excellent" :
    marks >= 75 ? "Very Good" :
    marks >= 50 ? "Pass" : "Fail"
}`);


// ============================================================
// SECTION 6: OBJECTS & ARRAYS INSIDE TEMPLATE LITERALS
// ============================================================

// Q1. Accessing object properties and array elements
/*
Object properties can be accessed using dot notation.

Example:
let student = { name: "Rahul" };
console.log(`Name: ${student.name}`);

Array elements can be accessed using their index.

Example:
let colors = ["Red", "Blue"];
console.log(`Color: ${colors[0]}`);
*/


// Q2. Predict the output
let employee = {
    name: "Meera",
    department: "HR"
};

console.log(`Employee: ${employee.name}`);
console.log(`Department: ${employee.department}`);


// Q3. Predict the output
let colors = ["Red", "Blue", "Green"];

console.log(`First Color: ${colors[0]}`);
console.log(`Last Color: ${colors[colors.length - 1]}`);


// Q4. Create a car object and display its details
let car = {
    brand: "Tata",
    model: "Nexon",
    year: 2025
};

console.log(`My car is a ${car.brand} ${car.model}, manufactured in ${car.year}.`);


// Q5. Display favourite cities using join()
let cities = ["Delhi", "Mumbai", "Pune", "Surat", "Jaipur"];

console.log(`My favourite cities are ${cities.slice(0, -1).join(", ")} and ${cities[cities.length - 1]}.`);


// Q6. Create an order summary
let order = {
    customerName: "Priya",
    product: "Notebook",
    quantity: 3,
    price: 50
};

console.log(`
ORDER SUMMARY
Customer: ${order.customerName}
Product: ${order.product}
Quantity: ${order.quantity}
Price per item: Rs. ${order.price}
Total Price: Rs. ${order.price * order.quantity}
`);


// Q7. Display the second student's details
let students = [
    { name: "Rahul", branch: "CSE", marks: 85 },
    { name: "Ananya", branch: "IT", marks: 88 },
    { name: "Krishna", branch: "AI", marks: 92 }
];

console.log(`
Student Name: ${students[1].name}
Branch: ${students[1].branch}
Marks: ${students[1].marks}
`);

// ============================================================
// SECTION 7: COMMON MISTAKES IN TEMPLATE LITERALS
// ============================================================

// Q1. Which symbol is used for template literals?
/*
Backticks (`) are used to create template literals.

Single quotes ('') and double quotes ("") create regular strings.
They do not support ${} interpolation.

Example:
let name = "Rohit";

console.log(`Hello ${name}`); // Hello Rohit
console.log("Hello ${name}"); // Hello ${name}
*/


// Q2. Predict the output
let name = "Rohit";

console.log(`Hello name`);
console.log(`Hello ${name}`);

// Q3. Find and correct the error
let price = 500;
console.log(`The price is ${price}`);

// Q4. Correct syntax to insert courseName
let courseName = "JavaScript";

console.log(`Course Name: ${courseName}`);


// Q5. Find and correct all mistakes
let name = "Sneha";
let age = 21;

let message = `My name is ${name}
I am ${age} years old.`;

console.log(message);

// Q6. Correct the total calculation
let a = 40;
let b = 60;

console.log(`Total: ${a + b}`);

// Q7. Display product details using template literals
let productName = "Headphones";
let quantity = 2;
let pricePerItem = 1500;
let total = quantity * pricePerItem;

let productDetails = `
Product: ${productName}
Quantity: ${quantity}
Price per item: Rs. ${pricePerItem}
Total Amount: Rs. ${total}
`;

console.log(productDetails);
