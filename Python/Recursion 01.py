# ==========================================
# PYTHON RECURSION - PRACTICE ASSIGNMENT
# ==========================================

# SECTION A - UNDERSTAND RECURSION

# Q1. Predict the Output

def show(n):
    if n == 0:
        print("Stop")
        return

    print(n)
    show(n - 1)
    print(n)

show(2)

# Output:
# 2
# 1
# Stop
# 1
# 2


# Q2. Find the Base Case

def total(n):
    if n == 0:
        return 0

    return n + total(n - 1)

# Base Case:
# if n == 0:
#     return 0
#
# Explanation:
# The base case stops recursion when n becomes 0.
# It returns 0 without making another recursive call.


# Q3. Find the Bug

def count(n):
    if n == 0:
        return

    count(n - 1)

# Explanation:
# The original function uses n + 1, which increases n
# instead of bringing it closer to 0.
# Changing it to n - 1 allows recursion to reach the base case.

count(2)


# Q4. Print or Return?

def answer(n):
    if n == 0:
        return 0

    n + answer(n - 1)

print(answer(3))

# Output:
# None
#
# Explanation:
# The recursive expression is calculated but not returned.
# Therefore, the function returns None by default.


# ==========================================
# SECTION B - BASIC RECURSIVE PROBLEMS
# ==========================================


# Q5. Count Down

def countdown(n):
    if n == 0:
        print("Done!")
        return

    print(n)
    countdown(n - 1)

countdown(3)
countdown(0)

# Output:
# 3
# 2
# 1
# Done!
# Done!


# Q6. Count Up

def count_up(n):
    if n == 0:
        return

    count_up(n - 1)
    print(n)

count_up(4)
count_up(0)

# Output:
# 1
# 2
# 3
# 4


# Q7. Sum from 1 to n

def sum_to(n):
    if n == 0:
        return 0

    return n + sum_to(n - 1)

print(sum_to(5))
print(sum_to(0))

# Output:
# 15
# 0


# Q8. Factorial

def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)

print(factorial(4))
print(factorial(0))

# Output:
# 24
# 1


# Q9. Sum of Digits

def digit_sum(n):
    if n == 0:
        return 0

    return (n % 10) + digit_sum(n // 10)

print(digit_sum(583))
print(digit_sum(7))
print(digit_sum(0))

# Output:
# 16
# 7
# 0


# Q10. Power

def power(base, exponent):
    if exponent == 0:
        return 1

    return base * power(base, exponent - 1)

print(power(2, 5))
print(power(9, 0))
print(power(3, 1))

# Output:
# 32
# 1
# 3


# Q11. Count Digits

def count_digits(n):
    if n < 10:
        return 1

    return 1 + count_digits(n // 10)

print(count_digits(5382))
print(count_digits(6))
print(count_digits(0))

# Output:
# 4
# 1
# 1


# ==========================================
# SECTION C - APPLY AND ANALYZE
# ==========================================


# Q12. Reverse a Number as a String

def reverse_text(text):
    if text == "":
        return ""

    return reverse_text(text[1:]) + text[0]

print(reverse_text("cat"))
print(reverse_text("a"))
print(reverse_text(""))

# Output:
# tac
# a
#


# Q13. Fibonacci Number

def fibonacci(n):
    if n == 0:
        return 0

    if n == 1:
        return 1

    return fibonacci(n - 1) + fibonacci(n - 2)

print(fibonacci(0))
print(fibonacci(1))
print(fibonacci(6))

# Output:
# 0
# 1
# 8


# Q14. Find the Maximum Digit

def max_digit(n):
    if n < 10:
        return n

    last_digit = n % 10
    remaining_max = max_digit(n // 10)

    if last_digit > remaining_max:
        return last_digit
    else:
        return remaining_max

print(max_digit(4729))
print(max_digit(555))
print(max_digit(0))

# Output:
# 9
# 5
# 0


# Q15. Trace the Return Values

def mystery(n):
    if n <= 1:
        return n

    return mystery(n - 1) + mystery(n - 2)

print(mystery(4))
print(mystery(0))
print(mystery(1))
print(mystery(2))

# Return calculations:
#
# mystery(0) = 0
# mystery(1) = 1
# mystery(2) = mystery(1) + mystery(0)
#            = 1 + 0 = 1
#
# mystery(3) = mystery(2) + mystery(1)
#            = 1 + 1 = 2
#
# mystery(4) = mystery(3) + mystery(2)
#            = 2 + 1 = 3
#
# Output:
# 3
# 0
# 1
# 1


# ==========================================
# SECTION D - EDGE CASES AND DEBUGGING
# ==========================================


# Q16. Fix the Factorial

def factorial(n):
    if n == 0:
        return 1

    return n * factorial(n - 1)

print(factorial(4))
print(factorial(0))

# Output:
# 24
# 1
#
# Explanation:
# The base case must return 1 because 0! = 1.
# Returning 0 would make every factorial result 0.


# Q17. Make Progress

def stop_at_zero(n):
    if n == 0:
        return

    print(n)
    stop_at_zero(n - 1)

stop_at_zero(5)

# Output:
# 5
# 4
# 3
# 2
# 1
#
# Explanation:
# The original function calls itself with the same value.
# Using n - 1 makes progress toward the base case.


# Q18. State the Limitation

# Explanation:
#
# If a recursive function makes too many nested calls,
# Python may raise a RecursionError.
#
# This happens when the maximum recursion depth is exceeded.
#
# A loop may be a better choice for very large counting tasks
# because loops do not create a new recursive function call
# for every iteration and use less call-stack memory.
