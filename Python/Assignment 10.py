
# ==========================================
# SECTION A: LIST BASICS AND INDEXING
# ==========================================
# Q1.

student_details = ["Aarav", 18, "B.Tech", 1]

print("Q1. Create and Display a List")
print("Student details:", student_details)
print("Data type:", type(student_details))
print("Number of elements:", len(student_details))


# Q2.

languages = ["Python", "Java", "C", "C++", "JavaScript", "PHP"]

print("\nQ2. Positive and Negative Indexing")
print("First element:", languages[0])
print("Third element:", languages[2])
print("Last element:", languages[-1])
print("Second-last element:", languages[-2])
print("Element at index -4:", languages[-4])


# Q3.

cities = ["Delhi", "Mumbai", "Pune", "Jaipur", "Surat", "Kolkata"]

cities[1] = "Ahmedabad"
cities[-1] = "Chennai"

text = "Python"

print("\nQ3. Modify List Elements")
print("Updated cities:", cities)
print("Original string:", text)


# Q4.

numbers = [10, 20, 30, 40, 50, 60, 70, 80]

print("\nQ4. List Slicing")
print("First four:", numbers[:4])
print("Index 2 to 5:", numbers[2:6])
print("Last three:", numbers[-3:])
print("Alternate elements:", numbers[::2])
print("Reverse:", numbers[::-1])


# ==========================================
# SECTION B: LOOPS AND LIST PROCESSING
# ==========================================

# Q5.

numbers = [8, 12, 16, 20, 24]

print("\nQ5. Display Elements with Index")

print("Using for loop:")
for i in range(len(numbers)):
    print("Index", i, ":", numbers[i])

print("\nUsing while loop:")
i = 0
while i < len(numbers):
    print("Index", i, ":", numbers[i])
    i += 1


# Q6.

marks = [78, 85, 92, 66, 89]

total = 0

for mark in marks:
    total += mark

average = total / len(marks)

print("\nQ6. Sum and Average")
print("Total marks:", total)
print("Average marks:", average)


# Q7.

digits = [1, 2, 3, 4, 5, 6]

reverse_number = ""

for digit in digits[::-1]:
    reverse_number += str(digit)

print("\nQ7. Reverse Number String")
print("Reverse number:", reverse_number)


# Q8.

numbers = [1, 2, 3, 4, 5, 6, 7, 8]

even_reverse = ""

for num in numbers[::-1]:
    if num % 2 == 0:
        even_reverse += str(num)

print("\nQ8. Even Numbers in Reverse Order")
print("Even numbers in reverse order:", even_reverse)

# Additional Practice
numbers = [10, 15, 21, 24, 30]

even_reverse = ""

for num in numbers[::-1]:
    if num % 2 == 0:
        even_reverse += str(num)

print("Additional practice:", even_reverse)


# Q9.

numbers = [10, -4, 0, 8, -2, 0, 5]

positive = 0
negative = 0
zeros = 0

for num in numbers:
    if num > 0:
        positive += 1
    elif num < 0:
        negative += 1
    else:
        zeros += 1

print("\nQ9. Count Positive, Negative and Zero")
print("Positive numbers:", positive)
print("Negative numbers:", negative)
print("Zeros:", zeros)

# Additional Practice
numbers = [-1, -2, -3, -4, -5]

positive = 0
negative = 0
zeros = 0

for num in numbers:
    if num > 0:
        positive += 1
    elif num < 0:
        negative += 1
    else:
        zeros += 1

print("Additional practice:")
print("Positive numbers:", positive)
print("Negative numbers:", negative)
print("Zeros:", zeros)


# ==========================================
# SECTION C: PREVIOUS CONCEPTS + LISTS
# ==========================================

# Q10.

numbers = [3, 8, 1, 6, 9, 4]

even_list = []
odd_list = []

for num in numbers:
    if num % 2 == 0:
        even_list = even_list + [num]
    else:
        odd_list = odd_list + [num]

print("\nQ10. Separate Even and Odd Numbers")
print("Even list:", even_list)
print("Odd list:", odd_list)


# Q11.

numbers = [14, 5, 29, -3, 18, 10]

largest = numbers[0]
smallest = numbers[0]

for num in numbers:
    if num > largest:
        largest = num

    if num < smallest:
        smallest = num

print("\nQ11. Largest and Smallest Elements")
print("Largest:", largest)
print("Smallest:", smallest)


# Q12.

first = [1, 2, 3, 2, 1]
second = [1, 2, 2, 3]

print("\nQ12. Palindrome Check")
print("First list is a palindrome:", first == first[::-1])
print("Second list is a palindrome:", second == second[::-1])


# Q13.

first = [10, 20, 30, 40]
second = [10, 20, 30, 40]
third = [10, 20, 40, 30]

print("\nQ13. Compare Two Lists")
print("first == second:", first == second)
print("first == third:", first == third)
print("second == third:", second == third)


# Q14.

first = []
second = []
third = first

print("\nQ14. Equality and Identity")
print("first == second:", first == second)
print("first is second:", first is second)
print("first == third:", first == third)
print("first is third:", first is third)

print("\nDifference between == and is:")
print("== checks whether two objects have equal values.")
print("is checks whether two variables refer to the same object.")


# Q15.

numbers = [2, 4, 2, 5, 4, 6, 5, 7]

unique_numbers = []

for num in numbers:
    if num not in unique_numbers:
        unique_numbers = unique_numbers + [num]

print("\nQ15. Remove Duplicate Values")
print("Original list:", numbers)
print("List without duplicates:", unique_numbers)

# Additional Practice
numbers = [3, 3, 3, 3, 3]

unique_numbers = []

for num in numbers:
    if num not in unique_numbers:
        unique_numbers = unique_numbers + [num]

print("Additional practice:")
print("List without duplicates:", unique_numbers)
