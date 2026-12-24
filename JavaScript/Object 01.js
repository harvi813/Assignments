// =====================================================
// SECTION 1: WHAT IS AN OBJECT?
// =====================================================

// Q1.

let book = {
    title: "Atomic Habits",
    author: "James Clear",
    pages: 320
};

console.log(book);


// Q2.

let details = {
    name: "Rahul",
    age: 20,
    isStudent: true
};

console.log(details);


// Q3.

let person = {
    name: "Asha",
    age: 19,
    isStudent: true,
    hobbies: ["Reading", "Coding"],
    address: {
        city: "Delhi",
        country: "India"
    }
};

console.log(person);


// Q4.

let example = {
    name: "Ravi",
    age: 21,
    isActive: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: {
        city: "Pune"
    },
    greet: function() {
        console.log("Hello!");
    }
};

example.greet();


// Q5.

let student = {
    name: "Mina",

    greet: function() {
        return "Hello, my name is " + this.name;
    }
};

console.log(student.greet());


// =====================================================
// SECTION 2: WHY DO WE NEED OBJECTS?
// =====================================================

// Q1.

let name = "Rahul";
let age = 20;
let city = "Delhi";

let personDetails = {
    name: name,
    age: age,
    city: city
};

console.log(personDetails);


// Q2.

let product = {
    name: "Laptop",
    price: 55000,
    available: true
};

console.log(product);


// Q3.

// Objects group related information together.
// Instead of managing many separate variables,
// we can access everything using one object.


// Q4.

let studentInfo = {
    name: "Asha",
    age: 19,
    course: "B.Tech"
};

let bookInfo = {
    title: "Python Basics",
    author: "John",
    pages: 200
};

console.log(studentInfo);
console.log(bookInfo);


// Q5.

let brand = "Toyota";
let model = "Fortuner";
let year = 2024;
let color = "Black";
let price = 3500000;

let car = {
    brand: brand,
    model: model,
    year: year,
    color: color,
    price: price
};

console.log(car);


// =====================================================
// SECTION 3: CREATING OBJECTS
// =====================================================

// Q1.

let student1 = {
    name: "Ravi",
    age: 20,
    marks: 85
};

console.log(student1);


// Q2.

let employee = new Object();

employee.name = "Amit";
employee.age = 25;
employee.salary = 40000;

console.log(employee);


// Q3.

function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}

let car1 = new Car("Toyota", "Fortuner");
let car2 = new Car("Hyundai", "Creta");

console.log(car1);
console.log(car2);


// Q4.

let employee1 = {
    name: "Rohan",
    age: 25,
    salary: 50000
};

function Employee(name, age, salary) {
    this.name = name;
    this.age = age;
    this.salary = salary;
}

let employee2 = new Employee("Rohan", 25, 50000);

console.log(employee1);
console.log(employee2);


// Q5.

function Student(name, marks) {
    this.name = name;
    this.marks = marks;
}

let students = [
    new Student("Asha", 90),
    new Student("Ravi", 85),
    new Student("Mina", 95)
];

console.log(students);


// =====================================================
// SECTION 4: ACCESSING OBJECT PROPERTIES
// =====================================================

// Q1.

let student2 = {
    name: "Asha",
    age: 19
};

console.log(student2.name);
console.log(student2.age);


// Q2.

let user = {
    "full name": "Rahul Sharma"
};

console.log(user["full name"]);


// Q3.

let person2 = {
    name: "Ravi",
    age: 21
};

let property = "age";

console.log(person2[property]);


// Q4.

let userDetails = {
    name: "Mina",
    age: 20,
    city: "Pune",
    course: "CSE",
    isStudent: true
};

// Dot notation
console.log(userDetails.name);
console.log(userDetails.age);
console.log(userDetails.city);
console.log(userDetails.course);
console.log(userDetails.isStudent);

// Bracket notation
console.log(userDetails["name"]);
console.log(userDetails["age"]);
console.log(userDetails["city"]);
console.log(userDetails["course"]);
console.log(userDetails["isStudent"]);


// Q5.

let person3 = {
    name: "Asha",
    age: 19
};

let key = "name";

// Correct
console.log(person3[key]);

// Incorrect: looks for a property literally named "key"
console.log(person3.key);


// =====================================================
// SECTION 5: ADDING NEW PROPERTIES
// =====================================================

// Q1.

let student3 = {
    name: "Ravi",
    age: 20
};

student3.course = "CSE";

console.log(student3);


// Q2.

let person4 = {
    name: "Mina"
};

person4["full name"] = "Mina Patel";

console.log(person4);


// Q3.

let details2 = {};

details2.name = "Asha";
details2.age = 19;
details2.city = "Delhi";
details2.course = "B.Tech";

console.log(details2);


// Q4.

let student4 = {
    name: "Rahul"
};

student4.marks = 90;
student4["favorite subject"] = "Math";

console.log(student4);


// Q5.

let person5 = {};

person5.name = "Ravi";
person5.age = 21;
person5["home city"] = "Pune";
person5["phone number"] = 1234567890;

console.log(person5);


// =====================================================
// SECTION 6: UPDATING PROPERTY VALUES
// =====================================================

// Q1.

let student5 = {
    name: "Asha",
    age: 18
};

student5.age = 19;

console.log(student5);


// Q2.

let product2 = {
    name: "Phone",
    price: 20000
};

product2.name = "Laptop";
product2["price"] = 50000;

console.log(product2);


// Q3.

let employee3 = {
    name: "Amit",
    salary: 30000,
    city: "Delhi"
};

console.log(employee3);

employee3.salary = 45000;
employee3.city = "Mumbai";

console.log(employee3);


// Q4.

let details3 = {
    age: 20
};

details3.age = "Twenty";

console.log(details3);


// Q5.

let student6 = {
    name: "Ravi",
    age: 20,
    city: "Pune"
};

let newAge = 21;
let newCity = "Delhi";

student6.age = newAge;
student6.city = newCity;

console.log(student6);


// =====================================================
// SECTION 7: DELETING PROPERTIES
// =====================================================

// Q1.

let student7 = {
    name: "Mina",
    age: 20,
    city: "Pune"
};

delete student7.city;

console.log(student7);


// Q2.

let person6 = {
    name: "Asha",
    age: 19
};

delete person6.salary;

console.log(person6);


// Q3.

let employee4 = {
    name: "Rahul",
    age: 25,
    city: "Delhi",
    salary: 40000
};

delete employee4.age;
delete employee4.city;

console.log(employee4);


// Q4.

let user2 = {
    name: "Ravi",
    age: 21
};

if ("age" in user2) {
    delete user2.age;
}

console.log(user2);


// Q5.

let person7 = {
    name: "Mina",
    age: 20
};

delete person7.age;

console.log(person7.age);

// Output: undefined
// The property no longer exists in the object.


// =====================================================
// SECTION 8: OBJECTS CAN STORE ANYTHING
// =====================================================

// Q1.

let student8 = {
    name: "Asha",
    hobbies: ["Reading", "Music", "Coding"]
};

console.log(student8);


// Q2.

let person8 = {
    name: "Ravi",
    address: {
        city: "Delhi",
        country: "India"
    }
};

console.log(person8);


// Q3.

let product3 = {
    name: "Smartphone",
    colors: ["Black", "Blue", "White"],

    manufacturer: {
        name: "Samsung",
        country: "South Korea"
    }
};

console.log(product3);


// Q4.

let student9 = {
    name: "Mina",
    marks: 90,

    getInfo: function() {
        return this.name + " scored " + this.marks;
    }
};

console.log(student9.getInfo());


// Q5.

let person9 = {
    name: "Rahul",
    age: 21,
    skills: ["HTML", "CSS", "JS"],

    address: {
        city: "Pune"
    },

    greet: function() {
        return "Hello " + this.name;
    }
};

console.log(person9.name);
console.log(person9.age);
console.log(person9.skills);
console.log(person9.address.city);
console.log(person9.greet());


// =====================================================
// SECTION 9: METHODS & THE THIS KEYWORD
// =====================================================

// Q1.

let message = {
    show: function() {
        console.log("Welcome to JavaScript!");
    }
};

message.show();


// Q2.

let person10 = {
    name: "Asha",

    greet: function() {
        console.log("Hello " + this.name);
    }
};

person10.greet();


// Q3.

let student10 = {
    name: "Ravi",
    marks: 85,

    getDetails: function() {
        return this.name + " " + this.marks;
    }
};

console.log(student10.getDetails());


// Q4.

let student11 = {
    name: "Mina",
    marks: 65,

    hasPassed: function() {
        return this.marks >= 40;
    }
};

console.log(student11.hasPassed());


// Q5.

let person11 = {
    firstName: "Rahul",
    lastName: "Sharma",
    age: 21,

    getFullName: function() {
        return this.firstName + " " + this.lastName;
    },

    isAdult: function() {
        return this.age >= 18;
    }
};

console.log(person11.getFullName());
console.log(person11.isAdult());


// =====================================================
// SECTION 10: LOOPING THROUGH AN OBJECT
// =====================================================

// Q1.

let student12 = {
    name: "Asha",
    age: 19,
    marks: 90
};

for (let key in student12) {
    console.log(key);
}


// Q2.

let student13 = {
    name: "Ravi",
    age: 20,
    marks: 85
};

for (let key in student13) {
    console.log(student13[key]);
}


// Q3.

let student14 = {
    name: "Mina",
    age: 21,
    marks: 95
};

for (let key in student14) {
    console.log(key + ": " + student14[key]);
}


// Q4.

let person12 = {
    name: "Asha",
    age: 19,
    city: "Delhi",
    course: "CSE"
};

let count = 0;

for (let key in person12) {
    count++;
}

console.log(count);


// Q5.

let details4 = {
    name: "Ravi",
    age: 20,
    marks: 90,
    city: "Pune",
    percentage: 85.5
};

for (let key in details4) {
    if (typeof details4[key] === "number") {
        console.log(key + ": " + details4[key]);
    }
}

// =====================================================
// SECTION 11: NESTED OBJECTS
// =====================================================

// Q1.

let student15 = {
    name: "Asha",

    address: {
        city: "Delhi",
        pincode: 110001
    }
};

console.log(student15);


// Q2.

console.log(student15.address.city);


// Q3.

let company = {
    name: "Tech Solutions",

    address: {
        city: "Pune",
        country: "India"
    },

    employees: ["Asha", "Ravi", "Mina"]
};

console.log(company);


// Q4.

let address = {
    city: "Mumbai",
    state: "Maharashtra",
    pincode: 400001
};

for (let key in address) {
    console.log(key + ": " + address[key]);
}


// Q5.

let school = {
    name: "ABC School",

    department: {
        name: "Computer Science",

        classroom: {
            roomNumber: 101
        }
    }
};

console.log(school.department.classroom.roomNumber);


// =====================================================
// SECTION 12: ARRAY OF OBJECTS
// =====================================================

// Q1.

let students2 = [
    { name: "Asha", marks: 90 },
    { name: "Ravi", marks: 85 },
    { name: "Mina", marks: 95 }
];

console.log(students2[0].name);


// Q2.

for (let student of students2) {
    console.log(student.name, student.marks);
}


// Q3.

let products = [
    { name: "Laptop", price: 50000 },
    { name: "Phone", price: 20000 },
    { name: "Tablet", price: 30000 }
];

for (let product of products) {
    console.log(product.name);
}


// Q4.

let highest = students2[0];

for (let student of students2) {
    if (student.marks > highest.marks) {
        highest = student;
    }
}

console.log(highest.name, highest.marks);


// Q5.

let students3 = [
    { name: "Asha", marks: 90 },
    { name: "Ravi", marks: 85 },
    { name: "Mina", marks: 95 },
    { name: "Arun", marks: 80 },
    { name: "Kiran", marks: 70 }
];

let totalMarks = 0;

for (let student of students3) {
    totalMarks += student.marks;
}

let average = totalMarks / students3.length;

console.log(average);


// =====================================================
// SECTION 13: OBJECTS VS ARRAYS
// =====================================================

// Q1.

let employee5 = {
    name: "Rahul",
    age: 25,
    department: "IT"
};

console.log(employee5);


// Q2.

let employeeNames = ["Rahul", "Asha", "Mina"];

console.log(employeeNames);


// Q3.

let singleBook = {
    title: "Atomic Habits",
    author: "James Clear"
};

let books = [
    { title: "Book One", author: "Author One" },
    { title: "Book Two", author: "Author Two" },
    { title: "Book Three", author: "Author Three" }
];

console.log(singleBook);
console.log(books);


// Q4.

// Object: Stores related data using named keys.
// Array: Stores an ordered collection of elements.

// Example:
// person.name
// numbers[0]

// Q5.

// One employee: Use an object.

let oneEmployee = {
    name: "Asha",
    salary: 30000
};

// Multiple employees: Use an array of objects.

let employees = [
    { name: "Asha", salary: 30000 },
    { name: "Ravi", salary: 40000 },
    { name: "Mina", salary: 35000 }
];

console.log(oneEmployee);
console.log(employees);


// =====================================================
// SECTION 14: CHECKING PROPERTIES & GETTING KEYS / VALUES
// =====================================================

// Q1.

let person13 = {
    name: "Asha",
    age: 19
};

console.log("age" in person13);


// Q2.

let student16 = {
    name: "Ravi",
    age: 20,
    marks: 85
};

console.log(Object.keys(student16));


// Q3.

let person14 = {
    name: "Mina",
    age: 21,
    city: "Pune"
};

console.log(Object.values(person14));
console.log(Object.entries(person14));


// Q4.

let user3 = {
    name: "Rahul",
    age: 20
};

let searchKey = "city";

if (searchKey in user3) {
    console.log(user3[searchKey]);
} else {
    console.log("Not found");
}


// Q5.

let details5 = {
    name: "Asha",
    age: 19,
    city: "Delhi",
    course: "CSE"
};

let propertyCount = Object.keys(details5).length;

console.log(propertyCount);


// =====================================================
// SECTION 15: COMPLETE EXAMPLE
// =====================================================

// Q1.

let student17 = {
    name: "Ravi",
    scores: [80, 90, 85],

    getTotal: function() {
        let total = 0;

        for (let score of this.scores) {
            total += score;
        }

        return total;
    }
};

console.log(student17.getTotal());


// Q2.

let student18 = {
    name: "Asha",
    scores: [80, 90, 85, 95],

    getAverage: function() {
        let total = 0;

        for (let score of this.scores) {
            total += score;
        }

        return total / this.scores.length;
    }
};

console.log(student18.getAverage());


// Q3.

let student19 = {
    name: "Mina",
    scores: [70, 80, 90],

    getResult: function() {
        let total = 0;

        for (let score of this.scores) {
            total += score;
        }

        let average = total / this.scores.length;

        return {
            total: total,
            average: average
        };
    }
};

console.log(student19.getResult());


// Q4.

let student20 = {
    name: "Ravi",
    scores: [80, 95, 75, 90],

    getHighest: function() {
        let highest = this.scores[0];

        for (let score of this.scores) {
            if (score > highest) {
                highest = score;
            }
        }

        return highest;
    }
};

console.log(student20.getHighest());


// Q5.

let student21 = {
    name: "Asha",
    scores: [85, 90, 80],

    getAverage: function() {
        let total = 0;

        for (let score of this.scores) {
            total += score;
        }

        return total / this.scores.length;
    },

    getGrade: function() {
        let average = this.getAverage();

        if (average >= 80) {
            return "A";
        } 
        else if (average >= 60) {
            return "B";
        } 
        else {
            return "C";
        }
    }
};

console.log(student21.getAverage());
console.log(student21.getGrade());


// =====================================================
// SECTION 16: COMMON MISTAKES
// =====================================================

// Q1.

let person15 = {
    name: "Rahul",
    age: 20
};

let key2 = "name";

// Wrong
console.log(person15.key2);

// Correct
console.log(person15[key2]);


// Q2.

let user4 = {
    "full name": "Asha Patel"
};

console.log(user4["full name"]);


// Q3.

let example2 = {
    name: "Ravi",
    age: 20,
    city: "Delhi"
};

// Correct: Access using the key.
console.log(example2.name);

// Avoid assuming that the first property
// will always be name in every object.


// Q4.

let person16 = {
    name: "Mina",

    greet: function() {
        // Wrong: this is missing.
        // console.log(name);

        // Correct:
        console.log(this.name);
    }
};

person16.greet();


// Q5.

let student22 = {
    name: "Asha",
    age: 19,
    marks: 90
};

// Mistake 1: Using dot notation with a variable key.

// Wrong:
// let key3 = "name";
// console.log(student22.key3);

// Correct:
let key3 = "name";
console.log(student22[key3]);


// Mistake 2: Using assignment instead of comparison.

// Wrong:
// if (student22.age = 20) { }

// Correct:
if (student22.age === 19) {
    console.log("Correct age");
}


// Mistake 3: Accessing a nested property incorrectly.

let student23 = {
    address: {
        city: "Pune"
    }
};

// Wrong:
// console.log(student23.city);

// Correct:
console.log(student23.address.city);
