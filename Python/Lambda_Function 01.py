# ==========================================
# SECTION A: LAMBDA FUNCTIONS
# ==========================================

# Q1.

greet = lambda: "Welcome to Python"

print(greet())


# Q2. 

square = lambda n: n * n

print(square(5))   # 25
print(square(8))   # 64
print(square(0))   # 0


# Q3.

smallest = lambda a, b: a if a < b else b

print(smallest(4, 7))  # 4
print(smallest(3, 9))  # 3
print(smallest(7, 7))  # 7


# ==========================================
# SECTION B: SORTING WITH sorted()
# ==========================================

# Q4.

numbers = [8, 3, 6, 1, 9, 2]

result = sorted(numbers)

print(result)


# Q5.

word = "banana"

result = sorted(word)

print(result)


# Q6.

numbers = [42, 15, 31, 28, 53, 14]

result = sorted(numbers, key=lambda n: n % 10)

print(result)


# Q7.

words = ["elephant", "cat", "tiger", "ox", "lion"]

result = sorted(words, key=lambda word: len(word))

print(result)


# ==========================================
# SECTION C: map() AND join()
# ==========================================

# Q8.

word = "hello"

result = "".join(map(lambda ch: ch.upper(), word))

print(result)


# Q9.

numbers = [5, 12, 20, 7]

result = list(map(lambda n: n + 10, numbers))

print(result)


# Q10.

numbers = [10, 20, 30, 40]

result = "-".join(map(str, numbers))

print(result)


# Q11.

word = "CODE"

result = "_".join(word)

print(result)


# Q12.

words = ["apple", "banana", "mango"]

result = list(map(lambda word: word.upper(), words))

print(result)


# Q13.

words = ["cat", "elephant", "dog", "tiger"]

result = list(map(lambda word: len(word), words))

print(result)


# ==========================================
# SECTION D: filter() WITH lambda
# ==========================================

# Q14.

word = "education"

result = "".join(filter(lambda ch: ch in "aeiou", word))

print(result)


# Q15.

numbers = [11, 20, 15, 8, 7, 14, 9, 6]

result = list(filter(lambda n: n % 2 == 0, numbers))

print(result)


# Q16.

words = ["apple", "banana", "orange", "grapes", "umbrella", "kiwi"]

result = list(filter(lambda word: word[0] in "aeiou", words))

print(result)


# Q17.

numbers = [12, 75, 50, 91, 34, 60, 49]

result = list(filter(lambda n: n > 50, numbers))

print(result)


# Q18.

words = ["pen", "apple", "book", "orange", "sun", "grapes"]

result = list(filter(lambda word: len(word) > 4, words))

print(result)


# ==========================================
# SECTION E: COMBINING filter(), map() AND join()
# ==========================================

# Q19.

numbers = [5, 12, 8, 25, 10, 31, 7, 16]

filtered = filter(lambda n: n > 10, numbers)

converted = map(str, filtered)

result = ",".join(converted)

print(result)


# Q20.

numbers = [3, 8, 11, 14, 5, 20, 7, 22]

filtered = filter(lambda n: n % 2 == 0, numbers)

converted = map(str, filtered)

result = "-".join(converted)

print(result)
