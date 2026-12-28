// ============================================================
// SECTION 1: PRIMITIVE TYPES VS REFERENCE TYPES
// ============================================================

// Q1. Predict the output
var x = 50;
var y = x;
y = 100;

console.log(x); // 50
console.log(y); // 100

// Primitive values are copied independently, so changing y does not affect x.


// Q2. Difference between primitive and reference types
/*
Primitive types:
- Store the actual value directly.
- When assigned to another variable, the value is copied.
- Changing one variable does not affect the other.

Reference types:
- Objects and arrays are reference types.
- Variables hold references to objects in memory.
- When assigned to another variable, the reference is copied.
- Both variables can access and modify the same object.
*/


// Q3. Complete the code so changing b does not affect a
var a = "Hello";
var b = a;

b = "World";

console.log(a); // Hello
console.log(b); // World


// Q4. Demonstrate primitive value copying
var num1 = 25;
var num2 = num1;

num2 = 50;

console.log("num1:", num1); // 25
console.log("num2:", num2); // 50

/*
Storing a value means copying the actual primitive value into another variable.
Storing a reference means copying the reference, so multiple variables can access the same object.
*/


// ============================================================
// SECTION 2: OBJECTS ARE STORED BY REFERENCE
// ============================================================

// Q1. Predict the output
var student1 = { name: "Arvind", age: 18 };
var student2 = student1;

student2.name = "Chetan";

console.log(student1.name); // Chetan
console.log(student2.name); // Chetan

// Both variables refer to the same object in memory.


// Q2.
/*
When one object variable is assigned to another, JavaScript copies
the reference to the object rather than creating a new object.

Therefore, both variables point to the same object.
Changing a property through either variable affects that object.
*/


// Q3. Create two more references
var profile = {
    name: "Vikram",
    age: 19,
    course: "CSE"
};

var profile2 = profile;
var profile3 = profile;

profile3.course = "AI & ML";

console.log(profile);


// Q4. Three variables referring to one object
var employee1 = {
    name: "Rahul",
    age: 22,
    department: "IT"
};

var employee2 = employee1;
var employee3 = employee1;

employee2.age = 23;
employee3.department = "Development";
employee1.name = "Rahul Patel";

console.log(employee1);


// ============================================================
// SECTION 3: CHANGES AFFECT THE SAME OBJECT
// ============================================================

// Q1. Predict the output
var s1 = { name: "Arvind", marks: 78 };
var s2 = s1;

s2.marks = 90;
s1.name = "Arvind Patel";

console.log(s1);

console.log(s2);

// Both variables refer to the same object, so both show the updated properties.


// Q2. 
/*
Changing a property through one reference changes the actual object
stored in memory.

Every other reference to that object sees the same change.

Only one object exists in this example, even though multiple variables
refer to it.
*/


// Q3. Update name and marks using different variables
var student = { name: "Chirag", marks: 85 };
var display = student;

student.name = "Chirag Patel";
display.marks = 95;

console.log(student);


// Q4. Modify a reference and then reassign it
var person1 = {
    name: "Amit",
    age: 20
};

var person2 = person1;

person2.age = 21;

person2 = {
    name: "Karan",
    age: 22
};

console.log(person1);

console.log(person2);

/*
The age change affected the original object because both variables
initially referred to the same object.

After reassignment, person2 refers to a different object.
Therefore, future changes through person2 will not affect person1.
*/


// ============================================================
// SECTION 4: ARRAYS WORK THE SAME WAY
// ============================================================

// Q1. Predict the output
var arr1 = [10, 20, 30];
var arr2 = arr1;

arr2.push(40);
arr1[0] = 100;

console.log(arr1); // [100, 20, 30, 40]
console.log(arr2); // [100, 20, 30, 40]


// Q2.
/*
Arrays are reference types in JavaScript.

When we write var b = a, JavaScript copies the reference
to the array, not the complete array.

Therefore, both variables point to the same array in memory.
*/


// Q3. Create a second reference and modify the array
var numbers = [5, 10, 15];

var numbers2 = numbers;

numbers2[0] = 50;
numbers2.push(20);

console.log(numbers);


// Q4. Modify the same array using two variables
var array1 = [1, 2, 3];
var array2 = array1;

array1[1] = 20;
array2.push(4);

console.log(array1);


// ============================================================
// SECTION 5: HOW TO MAKE AN INDEPENDENT COPY
// ============================================================

// Q1. Predict the output
var s1 = { name: "Harsh", marks: 88 };
var s2 = {};

s2.name = s1.name;
s2.marks = s1.marks;

s2.marks = 95;

console.log(s1.marks); // 88
console.log(s2.marks); // 95

// A new object was created, and primitive property values were copied into it.


// Q2. Reference copy vs manual independent copy
/*
Reference copy:
- Copies the reference of an existing object.
- Both variables point to the same object.
- Changes through one reference affect the other.

Manual independent copy:
- Creates a completely new object.
- Copies the required property values into the new object.
- Changes to one object do not affect the other.
*/


// Q3. Reference copy and manual independent copy
var original = {
    name: "Riya",
    marks: 92
};

var referenceCopy = original;

referenceCopy.marks = 95;

console.log("Original after reference copy:", original);

console.log("Reference copy:", referenceCopy);


var manualCopy = {};

manualCopy.name = original.name;
manualCopy.marks = original.marks;

manualCopy.marks = 100;

console.log("Original after manual copy:", original);

console.log("Manual copy:", manualCopy);


// Q4. Function that returns a manual copy
function copyStudent(student) {
    var newStudent = {};

    newStudent.name = student.name;
    newStudent.marks = student.marks;

    return newStudent;
}

var student1 = {
    name: "Aarav",
    marks: 85
};

var student2 = copyStudent(student1);

student2.marks = 98;

console.log("Original:", student1);

console.log("Copied:", student2);


// ============================================================
// SECTION 6: COMMON MISTAKES
// ============================================================

// Q1. Debug the code
var obj1 = { score: 50 };
var obj2 = obj1;

obj2.score = 80;

console.log(obj1.score);

// Common mistake:
// Assuming obj2 is a separate copy of obj1.
// Actual result: Both variables refer to the same object.


// Q2. Four common mistakes related to references
/*
MISTAKE 1: Assuming object assignment creates a new object.

Assumption:
var obj2 = obj1 creates an independent copy.

Reality:
Both variables refer to the same object.


MISTAKE 2: Assuming array assignment creates a new array.

Assumption:
var arr2 = arr1 creates a separate array.

Reality:
Both variables refer to the same array.


MISTAKE 3: Assuming changing a property through one reference
does not affect another reference.

Assumption:
Changing obj2.name will not affect obj1.name.

Reality:
Both references access the same object, so both show the change.


MISTAKE 4: Assuming reassigning a reference changes the original object.

Assumption:
Assigning a new object to obj2 also changes obj1.

Reality:
Reassignment makes obj2 point to a new object.
The original object remains accessible through obj1.
*/


// Q3. Demonstrate the common mistake and the correct method
var list1 = [1, 2, 3];

var list2 = list1;

list2.push(4);

console.log("After reference copy:");
console.log("list1:", list1); 
console.log("list2:", list2);


var list3 = [];

for (var i = 0; i < list1.length; i++) {
    list3[i] = list1[i];
}

list3.push(5);

console.log("After manual copy:");
console.log("list1:", list1); 
console.log("list3:", list3); 


// Q4. Function that modifies an object
function updateStudent(student) {
    student.marks = 100;
    student.name = "Updated Student";
}

var student = {
    name: "Rahul",
    marks: 75
};

updateStudent(student);

console.log(student);

/*
Explanation:

When the object is passed to the function, its reference is passed
by value.

The function receives a copy of the reference, which still points
to the same object.

Therefore, modifying its properties inside the function changes
the original object.

Returning the object is not necessary for these changes to be visible.
*/
