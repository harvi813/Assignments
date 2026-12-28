/* ==========================================================
   DESTRUCTURING IN JAVASCRIPT (ES6) – COMPLETE ASSIGNMENT
   ========================================================== */
/* ==================== 1. ARRAY DESTRUCTURING ==================== */

// Q1. What is array destructuring? Why do we use it?

// Array destructuring is an ES6 feature that allows us to
// unpack values from an array into separate variables.
// It makes code shorter and easier to read.


// Q2. Predict the output

    let employee = ["Riya", 25, "Developer"];

    let [name, age, role] = employee;

    console.log(name);
    console.log(age);
    console.log(role);


// Q3. Find and correct the error

    let colors = ["Red", "Green", "Blue"];

    let [first, second, third] = colors;

    console.log(first, second, third);

// Q4. Create a product array and extract its details

    let product = ["Laptop", 55000, 2];

    let [productName, productPrice, quantity] = product;

    console.log(productName);
    console.log(productPrice);
    console.log(quantity);


// Q5. Extract the first three programming languages

    let languages = ["JavaScript", "Python", "Java", "C++", "PHP"];

    let [language1, language2, language3] = languages;

    console.log(language1);
    console.log(language2);
    console.log(language3);


// Q6. Extract employee name, salary and city

    let employee = ["Karan", "IT", 25000, "Ahmedabad"];

    let [employeeName, , salary, city] = employee;

    console.log(employeeName);
    console.log(salary);
    console.log(city);


// Q7. Extract book details

    let book = ["The Alchemist", "Paulo Coelho", 350, 1988];

    let [title, author, price, publicationYear] = book;

    console.log(`${title} was written by ${author}. It costs ₹${price} and was published in ${publicationYear}.`);



/* ==================== 2. SKIP VALUES IN ARRAY DESTRUCTURING ==================== */

// Q1. How can we skip elements?

// We can skip an element by leaving an empty space
// between commas during array destructuring.

// Example: let [first, , third] = [10, 20, 30];


// Q2. Predict the output

    let numbers = [10, 20, 30, 40, 50];

    let [first, , third, , fifth] = numbers;

    console.log(first);
    console.log(third);
    console.log(fifth);


// Q3. Find and correct the mistake

    let fruits = ["Apple", "Mango", "Orange"];

    let [first, , third] = fruits;

    console.log(first);
    console.log(third);


// Q4. Extract first and fourth subjects

    let subjects = ["Maths", "Science", "English", "Computer", "Physics"];

    let [firstSubject, , , fourthSubject] = subjects;

    console.log(firstSubject);
    console.log(fourthSubject);

// Q5. Extract name, city and profession

    let person = ["Aarav", 21, "Male", "Ahmedabad", "Developer"];

    let [personName, , , personCity, profession] = person;

    console.log(personName);
    console.log(personCity);
    console.log(profession);


// Q6. Extract product name, brand and category

    let details = ["Laptop", 45000, "Dell", 2, "Electronics"];

    let [productName, , brand, , category] = details;

    console.log(productName);
    console.log(brand);
    console.log(category);


// Q7. Extract first, third, fifth and seventh days

    let days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    let [firstDay, , thirdDay, , fifthDay, , seventhDay] = days;

    console.log(firstDay);
    console.log(thirdDay);
    console.log(fifthDay);
    console.log(seventhDay);



/* ==================== 3. DEFAULT VALUES IN ARRAY DESTRUCTURING ==================== */

// Q1. What are default values?

// Default values are fallback values assigned to variables
// when the corresponding array element is undefined or missing.


// Q2. Predict the output

    let employee = ["Amit"];

    let [name, department = "IT"] = employee;

    console.log(name);
    console.log(department);


// Q3. Find and correct the mistake

    let product = ["Mobile"];
    let [name, price = 15000] = product;

    console.log(name);
    console.log(price);

// Q4. Extract name, age and city with default values

    let person = ["Neha"];

    let [personName, age = 20, city = "Surat"] = person;

    console.log(personName);
    console.log(age);
    console.log(city);


// Q5. Extract laptop details with default values
    let laptop = ["HP", 55000];

    let [brand, price, ram = "8GB", storage = "512GB"] = laptop;

    console.log(brand);
    console.log(price);
    console.log(ram);
    console.log(storage);


// Q6. Predict the output and explain
    let data = ["JavaScript", undefined, null];

    let [language, version = "ES6", category = "Programming"] = data;

    console.log(language);
    console.log(version);
    console.log(category);

// Explanation:
// The default value is used when an element is undefined or missing.
// Version is undefined, so "ES6" is used.
// Category is null, so its default value is not used.


// Q7. Extract student name, marks and grade

    let student = ["Rohan", 85];

    let [studentName, marks, grade = "Not Assigned"] = student;

    console.log(studentName);
    console.log(marks);
    console.log(grade);



/* ==================== 4. SWAP VARIABLES USING DESTRUCTURING ==================== */

// Q1. What is variable swapping?

// Variable swapping means exchanging the values of two variables.
// Destructuring allows us to swap variables without a third variable.

// Syntax: [a, b] = [b, a];


// Q2. Predict the output

    let x = 50;
    let y = 100;

    [x, y] = [y, x];

    console.log(x);
    console.log(y);


// Q3. Find and correct the error

    let a = 15;
    let b = 25;

    [a, b] = [b, a];

    console.log(a, b);


// Q4. Swap firstName and lastName

    let firstName = "Riya";
    let lastName = "Sharma";

    [firstName, lastName] = [lastName, firstName];

    console.log(firstName);
    console.log(lastName); 


// Q5. Rotate values of a, b and c

    let a = 10;
    let b = 20;
    let c = 30;

    [a, b, c] = [c, a, b];

    console.log(a);
    console.log(b);
    console.log(c); 


// Q6. Swap x and z without changing y

    let x = 5;
    let y = 10;
    let z = 15;

    [x, z] = [z, x];

    console.log(x);
    console.log(y);
    console.log(z);


// Q7. Rotate scores of three players

    let player1 = 80;
    let player2 = 90;
    let player3 = 95;

    [player1, player2, player3] = [player3, player1, player2];

    console.log("Player 1:", player1);
    console.log("Player 2:", player2);
    console.log("Player 3:", player3);


/* ==================== 5. REST OPERATOR IN ARRAY DESTRUCTURING ==================== */

// Q1. What is the rest operator?

// The rest operator (...) collects the remaining elements
// of an array into another array.
// It must always be the last element in the destructuring pattern.


// Q2. Predict the output

    let numbers = [5, 10, 15, 20, 25];

    let [first, second, ...remaining] = numbers;

    console.log(first);
    console.log(second);  
    console.log(remaining); 


// Q3. Find and correct the error

    let subjects = ["Maths", "English", "Science", "Computer"];

    // The rest operator must be at the end.
    let [first, ...remaining] = subjects;

    console.log(first); 
    console.log(remaining); 


// Q4. Extract first two cities and remaining cities

    let cities = [
        "Ahmedabad",
        "Surat",
        "Vadodara",
        "Rajkot",
        "Gandhinagar",
        "Bhavnagar"
    ];

    let [city1, city2, ...remainingCities] = cities;

    console.log(city1);
    console.log(city2);
    console.log(remainingCities);


// Q5. Extract first mark and remaining marks
    let marks = [85, 90, 78, 92, 88, 95];

    let [firstMark, ...remainingMarks] = marks;

    console.log(firstMark);   
    console.log(remainingMarks); 

// Q6. Extract first three students and remaining students

    let students = [
        "Aarav",
        "Riya",
        "Karan",
        "Neha",
        "Rohan",
        "Ishita",
        "Dhruv",
        "Mehul"
    ];

    let [student1, student2, student3, ...remainingStudents] = students;

    console.log(student1);
    console.log(student2);
    console.log(student3);
    console.log(remainingStudents);


// Q7. Extract products using rest operator

    let products = [
        "Laptop",
        "Mobile",
        "Tablet",
        "Keyboard",
        "Mouse",
        "Monitor"
    ];

    let [mainProduct, secondaryProduct, ...otherProducts] = products;

    console.log(mainProduct);
    console.log(secondaryProduct);
    console.log(otherProducts);



/* ==================== 6. OBJECT DESTRUCTURING ==================== */

// Q1. What is object destructuring?

// Object destructuring allows us to extract properties from an object
// and store them in separate variables.

// Difference:
// Array destructuring uses position.
// Object destructuring uses property names.


// Q2. Predict the output

    let car = {
        brand: "Toyota",
        model: "Fortuner",
        year: 2024
    };

    let { brand, model, year } = car;

    console.log(brand);
    console.log(model);
    console.log(year); 


// Q3. Find and correct the error

    let employee = {
        name: "Rohan",
        salary: 35000,
        department: "Sales"
    };


    let { name: employeeName, salary, department } = employee;

    console.log(employeeName, salary, department);


// Q4. Extract mobile details

    let mobile = {
        brand: "Samsung",
        model: "Galaxy S24",
        price: 75000,
        color: "Black"
    };

    let { brand, model, price, color } = mobile;

    console.log(brand);
    console.log(model);
    console.log(price);
    console.log(color);


// Q5. Extract only name and city

    let person = {
        name: "Neha",
        age: 22,
        city: "Vadodara",
        profession: "Designer",
        country: "India"
    };

    let { name, city } = person;

    console.log(name);
    console.log(city); 

// Q6. Extract courseName, fees and mode

    let course = {
        courseName: "Full Stack Development",
        duration: "6 Months",
        fees: 30000,
        mode: "Online"
    };

    let { courseName, fees, mode } = course;

    console.log(courseName);
    console.log(fees);
    console.log(mode);


// Q7. Extract movie details

    let movie = {
        name: "3 Idiots",
        director: "Rajkumar Hirani",
        rating: 8.4,
        releaseYear: 2009
    };

    let { name, director, rating, releaseYear } = movie;

    console.log(`${name} was directed by ${director}, released in ${releaseYear}, and has a rating of ${rating}.`);



/* ==================== 7. RENAME VARIABLES IN OBJECT DESTRUCTURING ==================== */

// Q1. What is variable renaming?

// Variable renaming allows us to assign an object property
// to a variable with a different name.

// Syntax: let { propertyName: newVariableName } = object;


// Q2. Predict the output
    let user = {
        name: "Dhruv",
        age: 24
    };

    let { name: userName, age: userAge } = user;

    console.log(userName);
    console.log(userAge);


// Q3. Find and correct the error

    let product = {
        name: "Keyboard",
        price: 1200
    };

    let { name: productName, price } = product;

    console.log(productName);
    console.log(price);      


// Q4. Extract customer name and city with renamed variables

    let customer = {
        name: "Priya",
        city: "Rajkot",
        age: 25
    };

    let {
        name: customerName,
        city: customerCity
    } = customer;

    console.log(customerName);
    console.log(customerCity);


// Q5. Rename teacher properties
    let teacher = {
        name: "Amit",
        subject: "JavaScript",
        experience: 5
    };

    let {
        name: teacherName,
        subject: subjectName,
        experience: yearsOfExperience
    } = teacher;

    console.log(teacherName);
    console.log(subjectName);
    console.log(yearsOfExperience);


// Q6. Rename laptop properties

    let laptop = {
        brand: "Lenovo",
        price: 65000,
        processor: "Intel i7",
        ram: "16GB"
    };

    let {
        brand: laptopBrand,
        price: laptopPrice,
        processor: cpu,
        ram: memory
    } = laptop;

    console.log(laptopBrand);
    console.log(laptopPrice);
    console.log(cpu);
    console.log(memory);


// Q7. Extract names from two different objects

    let student = {
        name: "Riya",
        age: 20
    };

    let teacher = {
        name: "Karan",
        subject: "Python"
    };

    let { name: studentName } = student;
    let { name: teacherName } = teacher;

    console.log(studentName);
    console.log(teacherName);



/* ==================== 8. DEFAULT VALUES IN OBJECT DESTRUCTURING ==================== */

// Q1. What are default values?

// Default values are fallback values assigned to variables
// when an object property is missing or undefined.
// They are not used when the property contains null.


// Q2. Predict the output

    let employee = {
        name: "Kunal"
    };

    let { name, salary = 25000 } = employee;

    console.log(name);
    console.log(salary);


// Q3. Find and correct the mistake
    let user = {
        username: "admin"
    };
    let { username, role = "Admin" } = user;

    console.log(username);
    console.log(role);  


// Q4. Extract student details with default semester

    let student = {
        name: "Riya",
        branch: "CSE"
    };

    let { name, branch, semester = 3 } = student;

    console.log(name);
    console.log(branch);
    console.log(semester);


// Q5. Extract order details with default delivery status

    let order = {
        product: "Headphones",
        quantity: 2
    };

    let {
        product,
        quantity,
        deliveryStatus = "Pending"
    } = order;

    console.log(product);
    console.log(quantity);
    console.log(deliveryStatus);


// Q6. Predict the output and explain

    let user = {
        name: "Aarav",
        city: null
    };

    let {
        name,
        city = "Ahmedabad",
        country = "India"
    } = user;

    console.log(name);  
    console.log(city);    
    console.log(country);

// Explanation:
// The city property exists and contains null, so its default is not used.
// The country property is missing, so "India" is assigned.


// Q7. Extract event details with default values

    let event = {
        eventName: "Tech Fest",
        location: "Ahmedabad"
    };

    let {
        eventName,
        location,
        date = "Not Announced",
        organizer = "College Committee"
    } = event;

    console.log(eventName);
    console.log(location);
    console.log(date);
    console.log(organizer);



/* ==================== 9. NESTED OBJECT DESTRUCTURING ==================== */

// Q1. What is nested object destructuring?

// Nested object destructuring allows us to extract properties
// from objects that are inside another object.
// It is useful for accessing deeply nested information easily.


// Q2. Predict the output

    let employee = {
        name: "Mehul",
        address: {
            city: "Surat",
            state: "Gujarat"
        }
    };

    let {
        address: { city, state }
    } = employee;

    console.log(city);
    console.log(state);


// Q3. Find and correct the error

    let company = {
        name: "Tech Solutions",
        location: {
            city: "Pune",
            country: "India"
        }
    };

    let {
        location: { city }
    } = company;

    console.log(city); 


// Q4. Extract employee street and city
    let employee = {
        name: "Ravi",
        address: {
            street: "MG Road",
            city: "Ahmedabad"
        }
    };

    let {
        address: { street, city }
    } = employee;

    console.log(street);
    console.log(city);


// Q5. Create school object and extract principal's name and city
    let school = {
        schoolName: "Bright Future School",

        principal: {
            name: "Mr. Sharma",
            experience: 15
        },

        location: {
            city: "Ahmedabad",
            state: "Gujarat"
        }
    };

    let {
        principal: { name },
        location: { city }
    } = school;

    console.log("Principal:", name);
    console.log("City:", city);


// Q6. Extract product specifications

    let product = {
        name: "Smart TV",
        specifications: {
            screen: "55 inches",
            resolution: "4K",
            connectivity: {
                wifi: true,
                bluetooth: true
            }
        }
    };

    let {
        name,
        specifications: {
            screen,
            resolution,
            connectivity: { wifi, bluetooth }
        }
    } = product;

    console.log(name);
    console.log(screen);
    console.log(resolution);
    console.log(wifi);
    console.log(bluetooth);


// Q7. Create college object and extract all details

    let college = {
        collegeName: "ABC College",

        department: {
            departmentName: "Computer Science",
            hod: "Dr. Patel"
        },

        contact: {
            email: "info@abccollege.com",
            phone: "9876543210"
        }
    };

    let {
        collegeName,
        department: {
            departmentName,
            hod
        },
        contact: {
            email,
            phone
        }
    } = college;

    console.log(collegeName);
    console.log(departmentName);
    console.log(hod);
    console.log(email);
    console.log(phone);



/* ==================== 10. DESTRUCTURING IN FUNCTION PARAMETERS ==================== */

// Q1. What is destructuring in function parameters?

// It allows us to extract object properties directly
// inside a function's parameter list.
// It makes functions shorter and avoids repeatedly accessing
// properties using object.propertyName.


// Q2. Predict the output

    function display({ name, city }) {
        console.log(`${name} lives in ${city}`);
    }

    display({
        name: "Ishita",
        city: "Mumbai"
    });


// Q3. Find and correct the error

    function showProduct({ name, price }) {
        console.log(name);
        console.log(price);
    }

    // Pass an object because the function expects an object.
    showProduct({
        name: "Laptop",
        price: 50000
    });



// Q4. Create showEmployee() function

    function showEmployee({ name, department, salary }) {
        console.log("Name:", name);
        console.log("Department:", department);
        console.log("Salary:", salary);
    }

    showEmployee({
        name: "Rohan",
        department: "IT",
        salary: 35000
    });


// Q5. Create displayBook() function

    function displayBook({ title, author, price }) {
        console.log("Title:", title);
        console.log("Author:", author);
        console.log("Price:", price);
    }

    displayBook({
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 350
    });


// Q6. Calculate final bill after discount

    function calculateBill({ price, quantity, discount }) {
        let total = price * quantity;
        let finalAmount = total - discount;

        console.log("Total Amount:", total);
        console.log("Discount:", discount);
        console.log("Final Bill:", finalAmount);
    }

    calculateBill({
        price: 1000,
        quantity: 3,
        discount: 500
    });


// Q7. Create displayStudent() with nested destructuring

    function displayStudent({
        name,
        branch,
        address: { city, state }
    }) {
        console.log("Name:", name);
        console.log("Branch:", branch);
        console.log("City:", city);
        console.log("State:", state);
    }

    displayStudent({
        name: "Aarav",
        branch: "CSE",
        address: {
            city: "Ahmedabad",
            state: "Gujarat"
        }
    });
