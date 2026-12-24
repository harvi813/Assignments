# ==========================================
# PYTHON DICTIONARY ASSIGNMENT
# ==========================================

# Problem 1 

name = "Asha"
age = 19

person = {
    "name": name,
    "age": age
}

print(person)


# Problem 2

person = {
    "name": "Ravi",
    "city": "Pune"
}

key = "city"

print(person[key])


# Problem 3

product = {
    "item": "pen",
    "price": 10
}

product["price"] = 15

print(product)


# Problem 4

person = {
    "name": "Mina"
}

person["course"] = "Python"

print(person)


# Problem 5

colors = {
    "red": "#f00",
    "green": "#0f0",
    "blue": "#00f"
}

del colors["green"]

print(colors)


# Problem 6

marks = {
    "Math": 90,
    "Science": 85,
    "English": 88
}

for subject, mark in marks.items():
    print(subject, mark)


# Problem 7

person = {
    "name": "Arun",
    "age": 20
}

key = "city"

print(person.get(key, "Unknown"))


# Problem 8

items = {
    "book": 120,
    "pen": 15,
    "bag": 500
}

total = 0

for price in items.values():
    total += price

print(total)


# Problem 9

dict1 = {
    "a": 1,
    "b": 2
}

dict2 = {
    "b": 5,
    "c": 3
}

result = dict1.copy()

for key, value in dict2.items():
    result[key] = value

print(result)


# Problem 10

words = ["apple", "pear", "apple", "mango", "pear", "apple"]

word_count = {}

for word in words:
    if word in word_count:
        word_count[word] += 1
    else:
        word_count[word] = 1

print(word_count)


# Problem 11

students = {
    "Asha": 82,
    "Ravi": 95,
    "Mina": 88
}

highest_marks = 0
highest_student = ""

for name, marks in students.items():
    if marks > highest_marks:
        highest_marks = marks
        highest_student = name

print(highest_student, highest_marks)


# Problem 12

students = {
    "Asha": {
        "Math": 90,
        "Science": 85
    },
    "Ravi": {
        "Math": 78,
        "Science": 92
    }
}

student = "Ravi"
subject = "Science"

print(students[student][subject])


# Problem 13

students = {
    "Asha": 101,
    "Ravi": 102,
    "Mina": 103
}

result = {}

for name, id_number in students.items():
    result[id_number] = name

print(result)


# Problem 14

products = {
    "tea": 40,
    "coffee": 80,
    "juice": 60,
    "water": 20
}

minimum = 60

for product in sorted(products):
    if products[product] >= minimum:
        print(product)


# Problem 15
departments = {
    "Sales": ["Asha", "Ravi"],
    "Tech": ["Mina", "Ravi"]
}

employees = {}

for department, names in departments.items():

    for name in names:

        if name in employees:
            employees[name].append(department)
        else:
            employees[name] = [department]

for name in sorted(employees):
    department_list = ", ".join(sorted(employees[name]))
    print(name + ": " + department_list)
