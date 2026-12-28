// ============================================================
// SECTION 1: REFERENCE DATATYPE & VALUE DATATYPE
// ============================================================

// Q1. Primitive value copying
var score = 85;
var newScore = score;

newScore = 95;

console.log(score);    // 85
console.log(newScore); // 95


// Q2. Object reference copying
var student = {
    name: "Chetan",
    age: 21
};

var temp = student;

temp.name = "Rahul";

console.log(student); 
console.log(temp);   


// Q3. Array reference copying
var marks = [70, 80, 90];
var copyMarks = marks;

copyMarks.push(95);

console.log(marks);    
console.log(copyMarks); 


// Q4. String value copying
var city = "Pune";
var newCity = city;

newCity = "Mumbai";

console.log(city);   
console.log(newCity); 


// Q5. Predict the output
var a = 40;
var b = a;
b = 60;

console.log(a); 
console.log(b); 
// Reason: Primitive values are copied independently.


// Q6. Predict the output
var obj1 = { name: "Priya" };
var obj2 = obj1;

obj2.name = "Sneha";

console.log(obj1.name); 

// Reason: Both variables refer to the same object.


// Q7. Theory: Value Datatype vs Reference Datatype

/*
Value Datatype:
- Stores primitive values.
- Assignment copies the actual value.
- Changing one variable does not affect another.

Example:
var x = 10;
var y = x;
y = 20;

console.log(x); // 10
console.log(y); // 20


Reference Datatype:
- Includes objects and arrays.
- Assignment copies the reference to the data.
- Multiple variables can refer to the same object.

Example:
var obj1 = { age: 20 };
var obj2 = obj1;

obj2.age = 25;

console.log(obj1.age); 
*/


// ============================================================
// SECTION 2: CALL BY VALUE & CALL BY REFERENCE (CALL BY SHARING)
// ============================================================

// Q1. Function that updates a number
function updateNumber(num) {
    num = 100;
}

var number = 50;

updateNumber(number);

console.log(number); 


// Q2. Function that updates student marks
function updateStudent(student) {
    student.marks = 95;
}

var student = {
    name: "Chetan",
    marks: 80
};

updateStudent(student);

console.log(student);


// Q3. Function that adds an element to an array
function addLanguage(languages) {
    languages.push("JavaScript");
}

var languages = ["Python", "Java", "C++"];

addLanguage(languages);

console.log(languages);


// Q4. Function that reassigns an object parameter
function replaceObject(obj) {
    obj = {
        name: "New Student",
        marks: 100
    };
}

var originalStudent = {
    name: "Rahul",
    marks: 80
};

replaceObject(originalStudent);

console.log(originalStudent);


// Q5. Predict the output
function change(x) {
    x = 200;
}

var num = 50;

change(num);

console.log(num); 


// Q6. Predict the output
function update(obj) {
    obj.city = "Delhi";
}

var person = { city: "Jaipur" };

update(person);

console.log(person.city);


// Q7. Theory: Call by Value and Call by Sharing

/*
JavaScript uses Call by Value.

For primitive values:
- The function receives a copy of the value.
- Changes to the parameter do not affect the original variable.

For objects:
- The function receives a copy of the object's reference.
- Both references can access the same object.
- Changing object properties inside the function affects the original object.

Call by Sharing means that the function receives a copy of the
reference to an existing object.

However, reassigning the function parameter does not change
the original variable's reference.
*/


// ============================================================
// SECTION 3: IMMUTABILITY & MUTABILITY
// ============================================================

// Q1. Demonstrate object mutability
var user = {
    name: "Meera"
};

user.name = "Ananya";

console.log(user);


// Q2. Demonstrate array mutability
var colors = ["Red", "Blue"];

colors.push("Green");

console.log(colors);


// Q3. Freeze an object
var student = {
    name: "Rahul",
    marks: 85
};

Object.freeze(student);

student.marks = 95;
student.city = "Ahmedabad";

console.log(student);

// Note: Object.freeze() prevents adding, deleting, or modifying the object's own properties in this example.


// Q4. Freeze an array
var numbers = [10, 20, 30];

Object.freeze(numbers);

.
// numbers.push(40); // Throws TypeError in strict mode
numbers[0] = 100;

console.log(numbers);


// Q5. Predict the output
var str = "Hello";

str[0] = "h";

console.log(str);
// Reason: Strings are immutable in JavaScript.


// Q6. Predict the output
var book = { title: "JS" };

Object.freeze(book);

book.title = "JavaScript";
book.pages = 300;

console.log(book);


// Q7. Theory: Mutable vs Immutable Data

/*
Mutable:
Data that can be changed after it is created.

Examples:
- Objects
- Arrays

Immutable:
Data that cannot be changed after it is created.

Examples:
- Strings
- Numbers
- Booleans

We can use Object.freeze() to prevent changes to an object's
own properties.

Example:
var user = { name: "Rahul" };
Object.freeze(user);

user.name = "Amit";

console.log(user.name); // Rahul

Note: Object.freeze() is shallow. Nested objects can still be
modified unless they are frozen separately.
*/


// ============================================================
// SECTION 4: USEFUL OBJECT BUILT-IN METHODS
// ============================================================

// Q1. Object.keys()
var student = {
    name: "Chetan",
    age: 21,
    course: "CSE"
};

var keys = Object.keys(student);

console.log(keys);

// Q2. Object.values()
var employee = {
    name: "Rahul",
    age: 25,
    salary: 30000
};

var values = Object.values(employee);

console.log(values);


// Q3. Object.entries()
var person = {
    name: "Amit",
    age: 22,
    city: "Pune"
};

var entries = Object.entries(person);

for (var i = 0; i < entries.length; i++) {
    console.log(entries[i]);
}

// Q4. Object.assign()
var obj1 = {
    name: "Rahul",
    age: 22
};

var obj2 = {
    city: "Ahmedabad",
    course: "CSE"
};

var combined = Object.assign({}, obj1, obj2);

console.log(combined);

// Q5. Predict the output
var car = {
    brand: "Tata",
    model: "Nexon",

    info: function() {
        console.log(this.brand + " " + this.model);
    }
};

car.info();


// Q6. Predict the output
var user = { name: "Rohan", age: 22 };

console.log("name" in user); // true
console.log("city" in user); // false


// Q7. Theory: this keyword

/*
The this keyword refers to the object that is used to call a method.

Example:
var student = {
    name: "Rahul",

    display: function() {
        console.log(this.name);
    }
};

student.display();

Output:
Rahul

Here, this refers to the student object.
*/


// ============================================================
// SECTION 5: COPYING OBJECTS & ARRAYS
// ============================================================

// Q1. Copy object using Object.assign()
var s1 = {
    name: "Riya",
    marks: 85
};

var s2 = Object.assign({}, s1);

s2.marks = 95;

console.log(s1);

console.log(s2);


// Q2. Copy object using spread operator
var person1 = {
    name: "Amit",
    age: 22
};

var person2 = { ...person1 };

person2.name = "Rahul";

console.log(person1);

console.log(person2);


// Q3. Copy array using slice()
var arr1 = [10, 20, 30];

var arr2 = arr1.slice();

arr2.push(40);

console.log(arr1); 
console.log(arr2);


// Q4. Copy array using spread operator
var numbers1 = [1, 2, 3, 4];

var numbers2 = [...numbers1];

numbers2[0] = 100;

console.log(numbers1);
console.log(numbers2);


// Q5. Predict the output
var obj1 = { x: 10 };

var obj2 = Object.assign({}, obj1);

obj2.x = 20;

console.log(obj1.x);
console.log(obj2.x);


// Q6. Predict the output
var a = [1, 2, 3];

var b = [...a];

b.push(4);

console.log(a);
console.log(b);


// Q7. Theory: Assignment vs Object.assign() vs Spread Operator

/*
Assignment (=):
- Copies the reference.
- Both variables point to the same object.

Example:
var a = { x: 10 };
var b = a;


Object.assign():
- Creates a new object and copies enumerable own properties.
- Creates a shallow copy.

Example:
var b = Object.assign({}, a);


Spread Operator:
- Creates a new object or array with copied elements/properties.
- Also creates a shallow copy.

Example:
var b = { ...a };

Important:
Object.assign() and spread operator create independent outer objects,
but nested objects are still shared.
*/


// ============================================================
// SECTION 6: JSON
// ============================================================

// Q1. Convert JavaScript object into JSON string
var student = {
    name: "Rahul",
    age: 21,
    city: "Ahmedabad"
};

var jsonString = JSON.stringify(student);

console.log(jsonString);


// Q2. Convert JSON string back into object
var convertedObject = JSON.parse(jsonString);

console.log(convertedObject.name);

// Q3. Convert object to JSON and parse it back
var person = {
    name: "Amit",
    age: 22
};

var json = JSON.stringify(person);

var parsedPerson = JSON.parse(json);

parsedPerson.name = "Chetan";

console.log(person);

console.log(parsedPerson);


// Q4. Convert manually written JSON string into object
var jsonData = '{"name":"Riya","marks":95}';

var studentData = JSON.parse(jsonData);

console.log(studentData.marks); // 95


// Q5. Predict the output
var student = { name: "Sneha", marks: 91 };

var str = JSON.stringify(student);

console.log(str);


// Q6. Predict the output
var jsonStr = '{"name":"Ravi","age":23}';

var obj = JSON.parse(jsonStr);

console.log(obj.name); 


// Q7. Theory: JavaScript Object vs JSON

/*
JavaScript Object:
- A data structure used in JavaScript.
- Can contain properties and methods.
- Property names do not always need quotation marks.
- Can contain different JavaScript values.

JSON:
- Stands for JavaScript Object Notation.
- A text-based data format used for storing and transferring data.
- Property names and string values must use double quotes.
- Does not support functions or undefined values as JSON data.

Example of JavaScript object:
var student = {
    name: "Rahul",
    display: function() {
        console.log(this.name);
    }
};

Example of JSON:
{
    "name": "Rahul",
    "age": 21
}

Functions cannot be stored as JSON values because JSON supports
data values, not executable JavaScript code.

JSON.stringify() omits function-valued object properties.
*/


// ============================================================
// SECTION 7: SHALLOW COPY VS DEEP COPY
// ============================================================

// Q1. Shallow copy using Object.assign()
var original = {
    name: "Rahul",
    address: {
        city: "Pune"
    }
};

var shallow = Object.assign({}, original);

shallow.address.city = "Ahmedabad";

console.log(original);

// Q2. Deep copy using JSON methods
var original = {
    name: "Rahul",
    address: {
        city: "Pune"
    }
};

var deep = JSON.parse(JSON.stringify(original));

deep.address.city = "Ahmedabad";

console.log(original);

console.log(deep);

// Q3. Shallow copy containing an array
var original = {
    name: "Rahul",
    subjects: ["Python", "Java"]
};

var copy = Object.assign({}, original);

copy.subjects.push("JavaScript");

console.log(original);

// Q4. Compare shallow copy and deep copy
var original = {
    name: "Amit",
    address: {
        city: "Pune"
    }
};

var shallowCopy = { ...original };

var deepCopy = JSON.parse(JSON.stringify(original));

shallowCopy.name = "Rahul";
shallowCopy.address.city = "Delhi";

deepCopy.name = "Chetan";
deepCopy.address.city = "Mumbai";

console.log("Original:", original);

console.log("Shallow Copy:", shallowCopy);

console.log("Deep Copy:", deepCopy);

// Q5. Predict the output
var original = {
    name: "Priya",
    address: { city: "Surat" }
};

var shallow = Object.assign({}, original);

shallow.address.city = "Ahmedabad";

console.log(original.address.city);


// Q6. Predict the output
var original = {
    name: "Priya",
    address: { city: "Surat" }
};

var deep = JSON.parse(JSON.stringify(original));

deep.address.city = "Rajkot";

console.log(original.address.city);


// Q7. Theory: Shallow Copy vs Deep Copy

/*
Shallow Copy:
- Creates a new outer object.
- Copies primitive property values.
- Nested objects and arrays are still shared.

Examples:
Object.assign({}, obj)
{ ...obj }

Deep Copy:
- Creates an independent copy of the object and its nested data.
- Changes in the copied nested objects do not affect the original.

Example:
JSON.parse(JSON.stringify(obj))

We prefer deep copying when:
- An object contains nested objects or arrays.
- We need to modify copied nested data independently.
- Changes should not affect the original object.

Note:
JSON-based deep copying has limitations. It does not preserve functions,
undefined values, Date objects, Map, Set, and several other special types.
For supported values in modern JavaScript, structuredClone() is another
deep-copy option.
*/


// ============================================================
// SECTION 8: NESTED OBJECTS, ARRAYS OF OBJECTS & COMPLEX STRUCTURES
// ============================================================

// Q1. Create a nested student object
var student = {
    name: "Rahul",
    address: {
        city: "Ahmedabad",
        pincode: 382715
    }
};

console.log(student.address.city);


// Q2. Array of three student objects
var students = [
    { name: "Rahul", marks: 85 },
    { name: "Meera", marks: 92 },
    { name: "Chetan", marks: 88 }
];

console.log(students[1].name);


// Q3. Add a student and update the first student's marks
students.push({
    name: "Riya",
    marks: 95
});

students[0].marks = 90;

console.log(students);


// Q4. Batch object containing an array of students
var batch = {
    batchName: "CSE-A",
    students: [
        { name: "Amit", marks: 80 },
        { name: "Riya", marks: 90 }
    ]
};

console.log(batch.students[0].name);


// Q5. Predict the output
var student = {
    name: "Rohan",
    address: {
        city: "Pune",
        pincode: 411001
    }
};

console.log(student.address.city);

student.address.city = "Mumbai";

console.log(student.address.city);


// Q6. Predict the output
var students = [
    { name: "Meera", marks: 88 },
    { name: "Kabir", marks: 76 }
];

students.push({ name: "Ananya", marks: 92 });

console.log(students[2].name);


// Q7. Theory: Nested Objects and Arrays of Objects

/*
Nested Object:
An object inside another object is called a nested object.

Example:
var student = {
    name: "Rahul",
    address: {
        city: "Pune"
    }
};

Array of Objects:
An array containing multiple objects.

It is useful for storing and managing multiple records.

Real-life example:
An e-commerce application can store multiple products:

var products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 }
];

Each object represents one product.
*/


// ============================================================
// SECTION 8 (ADDITIONAL): NESTED OBJECTS
// ============================================================

// A1. Create a nested book object
var book = {
    title: "JavaScript Basics",
    publisher: {
        name: "Tech Publications",
        year: 2024
    }
};

console.log(book.publisher.name);


// A2. Update city and add landmark
var order = {
    orderId: 101,
    customer: {
        name: "Kabir",
        address: {
            city: "Pune",
            pincode: 411001
        }
    }
};

order.customer.address.city = "Hyderabad";

order.customer.address.landmark = "City Center";

console.log(order);


// A3. Delete pincode
var hotel = {
    name: "Sea View",
    location: {
        city: "Goa",
        pincode: 403001,
        state: "Goa"
    }
};

delete hotel.location.pincode;

console.log(hotel);

// A4. Predict the output
var movie = {
    title: "Inception",
    details: {
        director: "Nolan",
        year: 2010
    }
};

movie.details.year = 2010;
movie.details.rating = 8.8;

console.log(movie.details);

// A5. Predict the output
var product = {
    id: 501,
    info: {
        brand: "Sony",
        price: 45000
    }
};

delete product.info.price;

console.log(product.info.brand); 
console.log(product.info.price);


// ============================================================
// SECTION 8 (ADDITIONAL): ARRAYS OF OBJECTS
// ============================================================

// B1. Create an array of four book objects
var books = [
    { title: "Atomic Habits", price: 400 },
    { title: "Deep Work", price: 350 },
    { title: "Ikigai", price: 300 },
    { title: "Rich Dad Poor Dad", price: 450 }
];

console.log(books[2].title);


// B2. Add a product and update the first product's price
var products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];

products.push({
    name: "Smartwatch",
    price: 10000
});

products[0].price = 55000;

console.log(products);


// B3. Filter movies with rating 8 or above and sort descending
var movies = [
    { title: "Interstellar", rating: 8.6 },
    { title: "Inception", rating: 8.8 },
    { title: "Tenet", rating: 7.5 },
    { title: "Dunkirk", rating: 7.8 },
    { title: "Gravity", rating: 8.7 }
];

var filteredMovies = movies.filter(function(movie) {
    return movie.rating >= 8;
});

filteredMovies.sort(function(a, b) {
    return b.rating - a.rating;
});

console.log(filteredMovies);

// B4. Sort cars in ascending order of price
var cars = [
    { brand: "Hyundai", price: 900000 },
    { brand: "Tata", price: 750000 },
    { brand: "Honda", price: 1100000 },
    { brand: "Maruti", price: 650000 }
];

cars.sort(function(a, b) {
    return a.price - b.price;
});

console.log(cars);


// B5. Calculate total and average course fees
var courses = [
    { name: "HTML", fees: 3000 },
    { name: "CSS", fees: 2500 },
    { name: "JavaScript", fees: 5000 },
    { name: "React", fees: 7000 }
];

var totalFees = 0;

for (var i = 0; i < courses.length; i++) {
    totalFees += courses[i].fees;
}

var averageFees = totalFees / courses.length;

console.log("Total Fees:", totalFees);       
console.log("Average Fees:", averageFees);   


// B6. Predict the output
var books = [
    { title: "Atomic Habits", price: 400 },
    { title: "Deep Work", price: 350 }
];

books.push({ title: "Ikigai", price: 300 });

books[0].price = 450;

console.log(books[2].title); 
console.log(books[0].price); 


// B7. Predict the output
var orders = [
    { id: 1, amount: 1500 },
    { id: 2, amount: 2200 },
    { id: 3, amount: 1800 }
];

var result = [];

for (var i = 0; i < orders.length; i++) {
    if (orders[i].amount > 1600) {
        result.push(orders[i]);
    }
}

console.log(result.length); 


// ============================================================
// SECTION 8 (ADDITIONAL): OBJECTS INSIDE OBJECTS AND ARRAYS
// ============================================================

// C1. Library object containing books
var library = {
    name: "City Library",

    books: [
        { title: "Atomic Habits", author: "James Clear" },
        { title: "Deep Work", author: "Cal Newport" },
        { title: "Ikigai", author: "Hector Garcia" }
    ]
};

console.log(library.books[1].author);

// C2. Print the city of the second customer
var store = {
    name: "Tech World",

    customers: [
        { name: "Ravi", city: "Delhi" },
        { name: "Sneha", city: "Jaipur" },
        { name: "Harsh", city: "Mumbai" }
    ]
};

console.log(store.customers[1].city); 


// C3. Update the price of the second item
var shop = {
    shopName: "Gadget Hub",

    items: [
        { name: "Mouse", price: 800 },
        { name: "Keyboard", price: 1500 },
        { name: "Monitor", price: 12000 }
    ]
};

shop.items[1].price = 1800;

console.log(shop.items);


// C4. Predict the output
var college = {
    name: "Code Institute",

    batches: [
        { id: "A1", strength: 30 },
        { id: "B1", strength: 25 }
    ]
};

college.batches[1].strength = 28;

console.log(college.batches[1].id);       
console.log(college.batches[1].strength);


// C5. Calculate the total course duration
var platform = {
    name: "LearnHub",

    courses: [
        { title: "Python", duration: 40 },
        { title: "Java", duration: 50 },
        { title: "C++", duration: 45 }
    ]
};

var total = 0;

for (var i = 0; i < platform.courses.length; i++) {
    total += platform.courses[i].duration;
}

console.log(total); 


// ============================================================
// EXTRA MIXED QUESTIONS: FILTERING & SORTING
// ============================================================

// C6. Filter products below 20000 and sort by ascending price
var products = [
    { name: "Headphones", price: 2500 },
    { name: "Smartwatch", price: 8000 },
    { name: "Speaker", price: 3500 },
    { name: "Camera", price: 22000 },
    { name: "Powerbank", price: 1500 }
];

var filteredProducts = products.filter(function(product) {
    return product.price < 20000;
});

filteredProducts.sort(function(a, b) {
    return a.price - b.price;
});

console.log(filteredProducts);

// C7. Sort movies by descending rating and get titles with rating >= 8
var movies = [
    { title: "Avatar", rating: 7.8 },
    { title: "Endgame", rating: 8.4 },
    { title: "Joker", rating: 8.4 },
    { title: "Tenet", rating: 7.4 },
    { title: "Dune", rating: 8.0 }
];

movies.sort(function(a, b) {
    return b.rating - a.rating;
});

var movieTitles = movies.filter(function(movie) {
    return movie.rating >= 8;
}).map(function(movie) {
    return movie.title;
});

console.log(movies);

console.log(movieTitles);
