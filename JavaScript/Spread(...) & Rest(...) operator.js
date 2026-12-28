// ============================================================
// ASSIGNMENT: SPREAD (...) & REST (...) OPERATOR IN JS (ES6)
// ============================================================

// ==================== 1. SPREAD WITH ARRAYS ====================

// Q1. Copy an array and add 40 without changing the original

    let original = [10, 20, 30];

    let newArray = [...original, 40];

    console.log("Original Array:", original);
    console.log("New Array:", newArray);


// Q2. Merge two arrays using spread

    let frontend = ["HTML", "CSS"];
    let backend = ["Node", "MongoDB"];

    let fullStack = [...frontend, ...backend];

    console.log(fullStack);

// Q3. Add values around scores and convert string into characters

    let scores = [45, 67, 89, 32, 90];

    let newScores = [0, ...scores, 100];

    console.log(newScores);
  
    let language = "JavaScript";

    let characters = [...language];

    console.log(characters);


// ==================== 2. SPREAD WITH OBJECTS ====================

// Q1. Make a shallow copy of an object

    let student = {
        name: "Arjun",
        age: 19
    };

    let studentCopy = { ...student };

    console.log(student);
    console.log(studentCopy);


// Q2. Merge two objects

    let personal = {
        name: "Krishna",
        city: "Ahmedabad"
    };

    let academic = {
        branch: "CSE",
        year: 2
    };

    let fullDetails = { ...personal, ...academic };

    console.log(fullDetails);
  

// Q3. Update an object without changing the original

    let user = {
        name: "Jenil",
        age: 20,
        city: "Surat"
    };

    let updatedUser = {
        ...user,
        age: 21,
        college: "CodingGita"
    };

    console.log("Original:", user);
    console.log("Updated:", updatedUser);
  

// ==================== 3. SPREAD IN FUNCTION CALLS ====================

// Q1. Multiply three numbers using spread

    function multiply(a, b, c) {
        return a * b * c;
    }

    let numbers = [2, 4, 5];

    let result = multiply(...numbers);

    console.log(result);


// Q2. Find the highest number using Math.max()

    let numbers = [78, 92, 65, 88, 95];

    let highest = Math.max(...numbers);

    console.log(highest);


// Q3. Introduce function using spread

    function introduce(name, age, city) {
        console.log(`${name} is ${age} years old and lives in ${city}.`);
    }

    let person1 = ["Arjun", 19, "Ahmedabad"];

    introduce(...person1);
    let person2 = ["Krishna", 20, "Surat", "CSE"];

    introduce(...person2);

    let person3 = ["Jenil", 21];

    introduce(...person3);


// ==================== 4. REST IN FUNCTION PARAMETERS ====================

// Q1. Create sumAll() using rest

    function sumAll(...numbers) {
        let sum = 0;

        for (let number of numbers) {
            sum += number;
        }

        return sum;
    }

    console.log(sumAll(10, 20, 30));
    console.log(sumAll(5, 10, 15, 20));
    console.log(sumAll(1, 2, 3, 4, 5));


// Q2. Create showDetails() using rest

    function showDetails(firstName, ...otherInfo) {
        console.log("First Name:", firstName);
        console.log("Other Information:", otherInfo);
    }

    showDetails("Arjun", 19, "Ahmedabad", "CSE");


// Q3. Calculate average using rest

    function calculateAverage(...marks) {
        if (marks.length === 0) {
            return 0;
        }

        let total = 0;

        for (let mark of marks) {
            total += mark;
        }

        return total / marks.length;
    }

    console.log(calculateAverage(80, 90, 70));
    console.log(calculateAverage(85, 95));
    console.log(calculateAverage(75)); 
    console.log(calculateAverage());



// ==================== 5. REST IN ARRAY DESTRUCTURING ====================

// Q1. Extract first element and remaining elements

    let languages = ["HTML", "CSS", "JavaScript", "React"];

    let [first, ...rest] = languages;

    console.log(first);
    console.log(rest); 

// Q2. Extract first two colors and collect the rest

    let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];

    let [firstColor, secondColor, ...remainingColors] = colors;

    console.log(firstColor);
    console.log(secondColor);
    console.log(remainingColors);


// Q3. Extract monitor, viceMonitor and remaining students.

    let names = ["Arjun", "Mahir", "Krishna", "Jenil", "Aryan", "Dev"];

    let [monitor, viceMonitor, ...students] = names;

    console.log("Monitor:", monitor);
    console.log("Vice Monitor:", viceMonitor);
    console.log("Students:", students);

    function addStudents(...newNames) {
        students.push(...newNames);
        return students;
    }

    let updatedStudents = addStudents("Riya", "Karan", "Neha");

    console.log("Updated Students:", updatedStudents);


// ==================== 6. REST IN OBJECT DESTRUCTURING ====================

// Q1. Extract name and collect remaining properties

    let student = {
        name: "Arjun",
        age: 19,
        branch: "CSE"
    };

    let { name, ...details } = student;

    console.log(name);
    console.log(details);


// Q2. Extract title and price and collect remaining properties

    let product = {
        id: 101,
        title: "Laptop",
        price: 45000,
        brand: "Dell",
        rating: 4.5
    };

    let { title, price, ...info } = product;

    console.log(title);
    console.log(price);
    console.log(info);


// Q3. Extract name and skills, collect remaining properties.
    let user = {
        name: "Krishna",
        age: 20,
        city: "Ahmedabad",
        skills: ["HTML", "CSS", "JS"],
        college: "CodingGita"
    };

    let { name, skills, ...profile } = user;

    console.log("Name:", name);
    console.log("Skills:", skills);
    console.log("Profile:", profile);

    function addSkills(...newSkills) {
        return [...skills, ...newSkills];
    }

    let updatedSkills = addSkills("React", "Node.js", "MongoDB");

    console.log("Updated Skills:", updatedSkills);
