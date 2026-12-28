localStorage.setItem("age", 25);
localStorage.setItem("isLoggedIn", true);
let age = Number(localStorage.getItem("age"));
let isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
console.log(age);
console.log(typeof age);
console.log(isLoggedIn);
console.log(typeof isLoggedIn);
