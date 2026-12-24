# 1. Sum of Digits at Even Positions

def sum_even_positions(n, position=1):
    if n == 0:
        return 0

    digit = n % 10

    if position % 2 == 0:
        return digit + sum_even_positions(n // 10, position + 1)
    else:
        return sum_even_positions(n // 10, position + 1)


print(sum_even_positions(583246))  


# 2. Reverse a Number Without Converting It to a String

def reverse_number_helper(n, reversed_num):
    if n == 0:
        return reversed_num

    digit = n % 10
    return reverse_number_helper(n // 10, reversed_num * 10 + digit)


def reverse_number(n):
    return reverse_number_helper(n, 0)


print(reverse_number(4827)) 


# 3. Check Whether a String Is a Palindrome
# No loops or slicing used.

def is_palindrome_helper(text, left, right):
    if left >= right:
        return True

    if text[left] != text[right]:
        return False

    return is_palindrome_helper(text, left + 1, right - 1)


def is_palindrome(text):
    return is_palindrome_helper(text, 0, len(text) - 1)


print(is_palindrome("level"))  


# 4. Count a Character in a String

def count_character(text, char):
    if len(text) == 0:
        return 0

    if text[0] == char:
        return 1 + count_character(text[1:], char)
    else:
        return count_character(text[1:], char)


print(count_character("programming", "m"))  


# 5. Find the Greatest Common Divisor (GCD)

def gcd(a, b):
    if b == 0:
        return a

    return gcd(b, a % b)


print(gcd(48, 18))  


# 6. Check Whether a Number Is Prime

def check_prime(n, divisor=2):
    if divisor * divisor > n:
        return True

    if n % divisor == 0:
        return False

    return check_prime(n, divisor + 1)


print(check_prime(29))  


# 7. Remove All Occurrences of a Character

def remove_character(text, char):
    if len(text) == 0:
        return ""

    if text[0] == char:
        return remove_character(text[1:], char)
    else:
        return text[0] + remove_character(text[1:], char)


print(remove_character("mississippi", "s"))  


# 8. Convert Decimal Number to Binary

def decimal_to_binary(n):
    if n == 0:
        return "0"

    return binary_helper(n)


def binary_helper(n):
    if n == 0:
        return ""

    return binary_helper(n // 2) + str(n % 2)


print(decimal_to_binary(13))  # 1101


# 9. Check Whether a String Contains Only Digits

def contains_only_digits(text):
    if len(text) == 0:
        return True

    if text[0] < '0' or text[0] > '9':
        return False

    return contains_only_digits(text[1:])


print(contains_only_digits("50291")) 


# 10. Find the Digital Root

def digit_sum(n):
    if n == 0:
        return 0

    return (n % 10) + digit_sum(n // 10)


def digital_root(n):
    if n < 10:
        return n

    return digital_root(digit_sum(n))


print(digital_root(9875))  
