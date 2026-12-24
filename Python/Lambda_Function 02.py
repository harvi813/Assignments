# ==========================================
# PYTHON ASSIGNMENT: LAMBDA FUNCTIONS
# ==========================================

# Q1. Add Two Numbers

add = lambda a, b: a + b
print(add(10, 20)) 

# Q2. Find the Square

square = lambda n: n ** 2
print(square(6))

# Q3. Find the Cube

cube = lambda n: n ** 3
print(cube(3))

# Q4. Check Even or Odd

even_odd = lambda n: "Even" if n % 2 == 0 else "Odd"
print(even_odd(7))

# Q5. Find the Greater Number

greater = lambda a, b: a if a > b else b
print(greater(45, 32))

# Q6. Convert Celsius to Fahrenheit

celsius_to_fahrenheit = lambda c: (c * 9 / 5) + 32
print(celsius_to_fahrenheit(25))

# Q7. Calculate the Length of a String

string_length = lambda text: len(text)
print(string_length("Python"))

# Q8. Convert a String to Uppercase

uppercase = lambda text: text.upper()
print(uppercase("hello world"))

# Q9. Find the Last Character

last_character = lambda text: text[-1]
print(last_character("Coding"))

# Q10. Calculate the Final Price

final_price = lambda price, discount: price - (price * discount / 100)
print(final_price(1000, 10)) 
