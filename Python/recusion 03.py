# 1. Print a Message N Times

def print_message(message, n):
    if n == 0:
        return

    print(message)
    print_message(message, n - 1)


print_message("Hello", 3)


# 2. Print Even Numbers from 2 to N

def print_even(n, current=2):
    if current > n:
        return

    print(current, end=" ")
    print_even(n, current + 2)


print_even(10)
print()


# 3. Find the Sum of Odd Numbers from 1 to N

def sum_odd(n):
    if n <= 0:
        return 0

    if n % 2 == 0:
        return sum_odd(n - 1)

    return n + sum_odd(n - 2)


print(sum_odd(7)) 


# 4. Count How Many Times a Digit Appears

def count_digit(number, target):
    if number == 0:
        if target == 0:
            return 1
        return 0

    if number % 10 == target:
        return 1 + count_digit(number // 10, target)

    return count_digit(number // 10, target)


print(count_digit(52525, 5)) 


# 5. Find the Product of Digits

def product_digits(number):
    if number < 10:
        return number

    return (number % 10) * product_digits(number // 10)


print(product_digits(234)) 


# 6. Find the First Digit of a Number

def first_digit(number):
    if number < 10:
        return number

    return first_digit(number // 10)


print(first_digit(5837)) 


# 7. Check Whether a Number Contains a Digit

def contains_digit(number, target):
    if number == 0:
        return target == 0

    if number % 10 == target:
        return True

    return contains_digit(number // 10, target)


print(contains_digit(4826, 8))  


# 8. Find the Length of a String

def string_length(text):
    if text == "":
        return 0

    return 1 + string_length(text[1:])


print(string_length("coding")) 


# 9. Count Vowels in a String

def count_vowels(text):
    if text == "":
        return 0

    if text[0] == 'a' or text[0] == 'e' or text[0] == 'i' or text[0] == 'o' or text[0] == 'u':
        return 1 + count_vowels(text[1:])

    return count_vowels(text[1:])


print(count_vowels("education")) 


# 10. Check Whether a String Is a Palindrome

def is_palindrome(word):

    def check(left, right):
        if left >= right:
            return True

        if word[left] != word[right]:
            return False

        return check(left + 1, right - 1)

    return check(0, string_length(word) - 1)


print(is_palindrome("level"))  # True
print(is_palindrome("python"))  # False


# BONUS CHALLENGE: UNDERSTAND RECURSION

# Question 1: Print a Message N Times
#
# 1. Base Case:
#    if n == 0:
#        return
#
# 2. Recursive Case:
#    Print the message and call the function with n - 1.
#
# 3. How Recursion Stops:
#    Every call decreases n by 1.
#    When n becomes 0, the function returns.
#
# 4. If Base Case Is Removed:
#    The function keeps calling itself until
#    Python raises RecursionError.


# Question 3: Sum of Odd Numbers from 1 to N
#
# 1. Base Case:
#    if n <= 0:
#        return 0
#
# 2. Recursive Case:
#    If n is odd, add n to sum_odd(n - 2).
#    If n is even, call sum_odd(n - 1).
#
# 3. How Recursion Stops:
#    The value of n keeps decreasing until
#    it becomes 0 or negative.
#
# 4. If Base Case Is Removed:
#    Recursive calls will continue without
#    a proper stopping condition.


# Question 6: Find the First Digit of a Number
#
# 1. Base Case:
#    if number < 10:
#        return number
#
# 2. Recursive Case:
#    Divide the number by 10 using integer division
#    and call the function again.
#
# 3. How Recursion Stops:
#    The number becomes a single digit.
#    The function returns that digit.
#
# 4. If Base Case Is Removed:
#    The function eventually reaches 0 and
#    keeps calling itself with 0, causing
#    RecursionError.
