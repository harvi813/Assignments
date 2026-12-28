function saveCity(city) {
    localStorage.setItem("city", city);
}

function getCity() {
    return localStorage.getItem("city") || "Not found";
}
saveCity("Ahmedabad");
console.log(getCity());
