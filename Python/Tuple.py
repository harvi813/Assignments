# ==========================================
# TUPLES IN PYTHON
# ==========================================

# Problem 1

numbers = (4, 7, 9)

print(numbers)


# Problem 2

colors = ("red", "blue", "green", "yellow")

print(colors[0])
print(colors[-1])


# Problem 3

numbers = (12, 5, 8, 20, 3)

print(len(numbers))


# Problem 4

fruits = ("apple", "mango", "pear")

fruit = "mango"

print(fruit in fruits)


# Problem 5

numbers = (2, 4, 6, 8, 10, 12)

print(numbers[1:4])


# Problem 6

tuple1 = (1, 3, 5)
tuple2 = (2, 4)

result = tuple1 + tuple2

print(result)


# Problem 7

items = ("ha", "ho")

result = items * 3

print(result)


# Problem 8

numbers = (5, 2, 5, 7, 5, 9)

target = 5

print(numbers.count(target))


# Problem 9

numbers = (14, 3, 9, 6)

print(min(numbers))
print(max(numbers))
print(sum(numbers))


# Problem 10

person = ("Mina", 21, "Pune")

name, age, city = person

print(name)
print(age)
print(city)


# Problem 11

numbers = (3, 6, 9, 12, 15)

result = numbers[::-1]

print(result)


# Problem 12

numbers = (10, 20, 30, 40, 50)

first, *middle, last = numbers

print(first)
print(middle)
print(last)


# Problem 13

numbers = (8, 4, 6, 4, 2)

target = 4

print(numbers.index(target))


# Problem 14

numbers = (5, 10, 15, 20)

result = numbers + (25,)

print(result)


# Problem 15

a = 7
b = 12

a, b = b, a

print(a)
print(b)
