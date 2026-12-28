// ==========================================
// 1. WHAT ARE ENHANCED OBJECT LITERALS?
// ==========================================

// Q1. Create a book object
    const book = {
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 299,
        pages: 208
    };

    console.log(book);



// Q2. Create an employee object using shorthand
    function createEmployee(name, age, department, salary) {
        return {
            name,
            age,
            department,
            salary
        };
    }

    const employee = createEmployee("Rahul", 22, "IT", 50000);
    console.log(employee);



// Q3. Create a reusable product object

    function createProduct(name, price, category, rating) {
        return {
            name,
            price,
            category,

            calculateDiscount() {
                return this.price * 0.9;
            },

            [category + "Rating"]: rating
        };
    }

    const product = createProduct("Laptop", 50000, "Electronics", 4.5);

    console.log(product);
    console.log("Discount Price:", product.calculateDiscount());
    console.log("Category Rating:", product.ElectronicsRating);


// ==========================================
// 2. PROPERTY SHORTHAND
// ==========================================

// Q1. Create a student object using shorthand

    const name = "Aarav";
    const age = 19;
    const city = "Ahmedabad";

    const student = {
        name,
        age,
        city
    };

    console.log(student);


// Q2. Create a mobile object using shorthand

    function createMobile(brand, model, price) {
        return {
            brand,
            model,
            price
        };
    }

    const mobile = createMobile("Samsung", "S24", 75000);
    console.log(mobile);



// Q3. Create an employee object with additional properties

    function createEmployee(name, age, salary, department, isPermanent = true) {
        const joiningYear = new Date().getFullYear();
        const annualSalary = salary * 12;

        return {
            name,
            age,
            salary,
            department,
            isPermanent,
            joiningYear,
            annualSalary
        };
    }

    const employee = createEmployee("Priya", 25, 40000, "HR");

    console.log(employee);



// ==========================================
// 3. METHOD SHORTHAND
// ==========================================

// Q1. Calculator object using method shorthand

    const calculator = {
        a: 10,
        b: 20,

        add() {
            console.log("Sum:", this.a + this.b);
        }
    };

    calculator.add();



// Q2. Student object with methods

    const student = {
        name: "Riya",
        age: 19,
        marks: 75,

        showDetails() {
            console.log("Name:", this.name);
            console.log("Age:", this.age);
            console.log("Marks:", this.marks);
        },

        checkResult() {
            if (this.marks >= 40) {
                console.log("Pass");
            } else {
                console.log("Fail");
            }
        }
    };

    student.showDetails();
    student.checkResult();



// Q3. Bank account with deposit, withdraw and transfer

    const bankAccount = {
        accountHolder: "Aarav",
        balance: 10000,
        accountNumber: 123456,

        deposit(amount) {
            if (amount > 0) {
                this.balance += amount;
                console.log("Deposited:", amount);
            } else {
                console.log("Enter a valid amount");
            }
        },

        withdraw(amount) {
            if (amount > 0 && amount <= this.balance) {
                this.balance -= amount;
                console.log("Withdrawn:", amount);
            } else {
                console.log("Insufficient balance or invalid amount");
            }
        },

        checkBalance() {
            console.log("Current Balance:", this.balance);
        },

        transfer(amount, anotherAccount) {
            if (amount > 0 && amount <= this.balance) {
                this.balance -= amount;
                anotherAccount.balance += amount;

                console.log("Transfer successful");
            } else {
                console.log("Insufficient balance or invalid amount");
            }
        }
    };

    const anotherAccount = {
        accountHolder: "Rohan",
        balance: 5000,
        accountNumber: 654321
    };

    bankAccount.deposit(2000);
    bankAccount.withdraw(1000);
    bankAccount.checkBalance();

    bankAccount.transfer(3000, anotherAccount);

    console.log("Sender Balance:", bankAccount.balance);
    console.log("Receiver Balance:", anotherAccount.balance);



// ==========================================
// 4. COMPUTED PROPERTY NAMES
// ==========================================

// Q1. Create an object using a computed property name

    const key = "marks";

    const student = {
        [key]: 95
    };

    console.log(student);



// Q2. Store subject marks using computed property names

    const subject1 = "Maths";
    const subject2 = "Science";
    const subject3 = "English";

    const studentMarks = {
        [subject1]: 90,
        [subject2]: 85,
        [subject3]: 92
    };

    console.log(studentMarks);



// Q3. Create a dynamic examination report

    function createReport(studentName, year, marks) {
        return {
            name: studentName,
            year,

            ["marks_" + year]: marks,

            ["result_" + year]: marks >= 40 ? "Pass" : "Fail"
        };
    }

    const report = createReport("Arjun", 2025, 85);

    console.log(report);



// ==========================================
// 5. COMBINING ALL THREE FEATURES
// ==========================================

// Q1. Student object using shorthand, method shorthand and computed property

    const name = "Karan";
    const age = 20;
    const subject = "Maths";

    const student = {
        name,
        age,

        [subject]: 95,

        showDetails() {
            console.log("Name:", this.name);
            console.log("Age:", this.age);
            console.log("Maths Marks:", this[subject]);
        }
    };

    console.log(student);
    student.showDetails();



// Q2. Product object with dynamic warehouse stock

    const name = "Keyboard";
    const price = 1200;
    const quantity = 5;
    const location = "Ahmedabad";

    const product = {
        name,
        price,
        quantity,

        calculateTotal() {
            return this.price * this.quantity;
        },

        [location]: 100
    };

    console.log(product);
    console.log("Total Price:", product.calculateTotal());
    console.log("Available Stock:", product[location]);



// Q3. Employee object using all three features

    function createEmployee(name, age, department, salary, joiningYear) {
        const currentYear = new Date().getFullYear();

        return {
            name,
            age,
            department,
            salary,
            joiningYear,

            ["experience_" + joiningYear]: currentYear - joiningYear,

            showDetails() {
                console.log("Name:", this.name);
                console.log("Age:", this.age);
                console.log("Department:", this.department);
                console.log("Salary:", this.salary);
                console.log("Joining Year:", this.joiningYear);
                console.log(
                    "Experience:",
                    this["experience_" + this.joiningYear],
                    "years"
                );
            },

            calculateBonus() {
                return this.salary * 12 * 0.10;
            }
        };
    }

    const employee = createEmployee(
        "Neha",
        25,
        "Development",
        50000,
        2022
    );

    employee.showDetails();
    console.log("Annual Bonus:", employee.calculateBonus());



// ==========================================
// 6. PRACTICAL USE CASES
// ==========================================

// Q1. Returning objects from functions

    function getStudent() {
        const name = "Dev";
        const age = 19;
        const branch = "CSE";

        return {
            name,
            age,
            branch
        };
    }

    const student = getStudent();
    console.log(student);


// Q2. Dynamic form fields

    function createFormData(fieldName, value) {
        return {
            [fieldName]: value
        };
    }

    const formData = createFormData(
        "email",
        "student@gmail.com"
    );

    console.log(formData);


// Q3. API response formatting

    function sendResponse(statusCode, data, message) {
        return {
            statusCode,
            data,
            message,
            timestamp: Date.now(),

            ["http_" + statusCode]: statusCode < 400
        };
    }

    const response = sendResponse(
        200,
        { name: "Aarav", age: 19 },
        "Request successful"
    );

    console.log(response);
