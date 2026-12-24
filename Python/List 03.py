# Q1. First and Last Item
n = int(input())
numbers = list(map(int, input().split()))

print("First:", numbers[0])
print("Last:", numbers[-1])


# Q2. Find an Item by Position
n = int(input())
colors = input().split()
position = int(input())

print(colors[position])


# Q3. Access from the End
n = int(input())
foods = input().split()

print(foods[-2])


# Q4. Update a List Item
n = int(input())
scores = list(map(int, input().split()))
position = int(input())
new_score = int(input())

scores[position] = new_score

print(scores)


# Q5. Get the First Three Items
n = int(input())
numbers = list(map(int, input().split()))

print(numbers[:3])


# Q6. Get Items from the Middle to the End
n = int(input())
letters = input().split()

print(letters[2:])


# Q7. Pick Every Second Number
n = int(input())
numbers = list(map(int, input().split()))

print(numbers[::2])


# Q8. Reverse a List with Slicing
n = int(input())
letters = input().split()

print(letters[::-1])


# Q9. Add a New Item
n = int(input())
numbers = list(map(int, input().split()))
new_number = int(input())

numbers.append(new_number)

print(numbers)


# Q10. Add Several Items
n = int(input())
first = list(map(int, input().split()))

m = int(input())
second = list(map(int, input().split()))

first.extend(second)

print(first)


# Q11. Count a Value
n = int(input())
numbers = list(map(int, input().split()))
target = int(input())

print(numbers.count(target))


# Q12. Sort Numbers
n = int(input())
numbers = list(map(int, input().split()))

numbers.sort()

print(numbers)


# Q13. Read a Nested List
rows, columns = map(int, input().split())

matrix = []

for i in range(rows):
    row = list(map(int, input().split()))
    matrix.append(row)

print(matrix[1][0])


# Q14. Sum Each Matrix Row
rows, columns = map(int, input().split())

matrix = []

for i in range(rows):
    row = list(map(int, input().split()))
    matrix.append(row)

for row in matrix:
    print(sum(row))


# Q15. Add Two Matrices
rows, columns = map(int, input().split())

matrix1 = []
matrix2 = []

for i in range(rows):
    row = list(map(int, input().split()))
    matrix1.append(row)

for i in range(rows):
    row = list(map(int, input().split()))
    matrix2.append(row)

result = []

for i in range(rows):
    row = []
    for j in range(columns):
        row.append(matrix1[i][j] + matrix2[i][j])
    result.append(row)

for row in result:
    print(*row)
