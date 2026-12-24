# ==============================
# SECTION A - OUTPUT GUESSING
# ==============================

# Q1.
text = "python"
print("p" in text)
print("P" in text)
print("tho" in text)
print("java" in text)


# Q2.
numbers = [10, 20, 30, 40, 50]
print(10 in numbers)
print(25 in numbers)
print(50 in numbers)
print(10 not in numbers)


# Q3.
a = "Good"
b = "Morning"
print(a + b)
print(a + " " + b)


# Q4.
first = [1, 2]
second = [3, 4]
result = first + second
print(result)
print(first)
print(second)


# Q5.
numbers = []
numbers.append(10)
numbers.append(20)
numbers.append(30)
print(numbers)
print(len(numbers))


# Q6.
details = []
details.append("Aarav")
details.append(18)
details.append(True)
details.append(75.5)
print(details)
print(type(details[1]))
print(type(details[2]))


# Q7.
a = 10
b = a
b += 1
print(a)
print(b)


# Q8.
first = [1, 2, 3]
second = first
second += [4]
print(first)
print(second)
print(first is second)


# Q9. 
first = [5, 10, 15]
second = first
second.append(20)
print(first)
print(second)
print(id(first) == id(second))


# Q10.
first = [1, 2, 3]
second = first.copy()
second.append(4)
print(first)
print(second)
print(first is second)
print(first == second)


# Q11.
first = ["red", "green", "blue"]
second = first.copy()
print(first == second)
print(first is second)
print(id(first) == id(second))


# Q12.
numbers = [10, 30, 40]
numbers.insert(1, 20)
numbers.insert(0, 5)
print(numbers)


# Q13.
numbers = [0, 1]
numbers.insert(5, 2)
print(numbers)
print(numbers[2])


# Q14.
first = [1, 2]
second = [3, 4]
first.extend(second)
print(first)
print(second)


# Q15.
numbers = []
numbers.extend([1, 2])
numbers.extend([[3, 4]])
print(numbers)
print(len(numbers))
print(numbers[2])


# Q16.
numbers = [10, 20, 30, 40]
removed = numbers.pop()
print(numbers)
print(removed)


# Q17.
numbers = [10, 20, 30, 40, 50]
removed = numbers.pop(1)
print(numbers)
print(removed)


# Q18.
numbers = [1, 2, 2, 3, 2, 4]
numbers.remove(2)
print(numbers)
print(numbers.count(2))


# Q19.
numbers = [10, 20, 30, 40, 50]
del numbers[1]
print(numbers)


# Q20.
numbers = [10, 20, 30, 40, 50, 60]
del numbers[1:4]
print(numbers)


# Q21.
numbers = [1, 2, 3, 4]
numbers.clear()
print(numbers)
print(len(numbers))


# Q22.
numbers = [10, 20, 30, 20, 40]
print(numbers.index(20))
print(numbers.index(40))


# Q23.
numbers = [1, 2, 3, 3, 3, 4, 4, 5]
print(numbers.count(3))
print(numbers.count(4))
print(numbers.count(7))


# Q24.
numbers = [20, 10, 5, 10, 13, 34]
numbers.sort()
print(numbers)

words = ["ball", "apple", "cat"]
words.sort()
print(words)


# Q25.
first = [5, 2, 8, 1]
first.sort()
print(first)

first.reverse()
print(first)

second = [5, 2, 8, 1]
second.reverse()
print(second)

# ==============================
# SECTION B - PROGRAMMING
# ==============================

# Q26.
word = input("Enter a word: ")
character = input("Enter a character: ")

if character in word:
    print(character, "is present in", word + ".")
else:
    print(character, "is not present in", word + ".")


# Q27.
numbers = [12, 25, 38, 45, 50, 63]
num = int(input("Enter a number: "))

if num in numbers:
    print(num, "is present in the list.")
else:
    print(num, "is not present in the list.")


# Q28.
first_name = input("Enter first name: ")
last_name = input("Enter last name: ")
full_name = first_name + " " + last_name
print("Full name:", full_name)


# Q29.
first = [10, 20, 30]
second = [40, 50, 60]
combined = first + second

print("First list:", first)
print("Second list:", second)
print("Combined list:", combined)


# Q30.
numbers = []
n = int(input("How many numbers do you want to enter? "))

for i in range(n):
    num = int(input(f"Enter {i+1}-number: "))
    numbers.append(num)

print("Final list:", numbers)
print("Total elements:", len(numbers))


# Q31.
students = []
n = int(input("How many students? "))

for i in range(n):
    name = input(f"Enter student {i+1} name: ")
    students.append(name)

print("Student names:", students)


# Q32.
numbers = []
even_numbers = []

n = int(input("How many numbers? "))

for i in range(n):
    num = int(input(f"Enter number {i+1}: "))
    numbers.append(num)

    if num % 2 == 0:
        even_numbers.append(num)

print("Original list:", numbers)
print("Even numbers:", even_numbers)


# Q33.
first = [10, 20, 30]
second = first
second.append(40)

print("First list:", first)
print("Second list:", second)
print("Same object:", first is second)


# Q34.
original = [2, 4, 6, 8]
copied = original.copy()
copied.append(10)

print("Original list:", original)
print("Copied list:", copied)
print("Same object:", original is copied)


# Q35.
original = [[1, 2], [3, 4]]
copied = original.copy()

copied[0].append(5)
copied[1] = [7, 8]

print("Original:", original)
print("Copied:", copied)


# Q36.
numbers = [10, 20, 40, 50]

num = int(input("Enter a number: "))
index = int(input("Enter an index: "))

numbers.insert(index, num)
print("Updated list:", numbers)


# Q37.
names = ["Riya", "Aman", "Karan"]
name = input("Enter a name: ")

names.insert(0, name)
print("Updated names:", names)


# Q38.
morning_batch = ["Aarav", "Riya", "Kabir"]
evening_batch = ["Meera", "Dev"]

morning_batch.extend(evening_batch)

print("Morning batch:", morning_batch)
print("Evening batch:", evening_batch)


# Q39.
numbers = []

numbers.extend([10, 20])
numbers.extend([30, 40, 50])

print("Final list:", numbers)
print("Length:", len(numbers))


# Q40.
numbers = [10, 20, 30, 40, 50]

removed = numbers.pop()

print("Updated list:", numbers)
print("Removed value:", removed)


# Q41.
numbers = [5, 10, 15, 20, 25, 30]

index = int(input("Enter index to remove: "))
removed = numbers.pop(index)

print("Removed value:", removed)
print("Updated list:", numbers)


# Q42.
numbers = [10, 20, 30, 20, 40, 20]

num = int(input("Enter value to remove: "))
numbers.remove(num)

print("Updated list:", numbers)


# Q43.
numbers = [10, 20, 30, 40, 50, 60, 70]

del numbers[1]
del numbers[2:4]

print("Final list:", numbers)


# Q44.
subjects = ["Python", "Maths", "English", "Physics"]

subjects.clear()

print("Subjects:", subjects)
print("Length:", len(subjects))


# Q45.
numbers = [12, 25, 18, 25, 30, 25]

num = int(input("Enter number to search: "))
index = numbers.index(num)

print("First occurrence index:", index)


# Q46.
numbers = [2, 4, 2, 6, 2, 8, 4, 10]

num = int(input("Enter number: "))
count = numbers.count(num)

print(num, "occurs", count, "times.")


# Q47.
numbers = [45, 12, 78, 23, 9, 56]

numbers.sort()
print("Ascending order:", numbers)

numbers.sort(reverse=True)
print("Descending order:", numbers)


# Q48. 
names = ["Rohan", "Aman", "Meera", "Karan", "Asha"]

names.sort()
print("Sorted names:", names)


# Q49.
numbers = [10, 30, 20, 50, 40]

print("Before reverse:", numbers)

numbers.reverse()

print("After reverse:", numbers)


# Q50.
matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]

print("First element:", matrix[0][0])

matrix[0][0] = 10

print("Updated matrix:", matrix)

print("Matrix elements:")

for row in matrix:
    for element in row:
        print(element)
