# Q1
# Output:
# 6
# 6


# Q2
# Output:
# Inside: 50
# Outside: 100


# Q3
# Output:
# Welcome to ABC College
# ABC College


# Q4
# Output:
# UnboundLocalError
# Python considers x a local variable because it is assigned inside the function.
# It is accessed before being assigned a local value.


# Q5
# Output:
# 10
# 20
# 10


# Q6
# Output:
# Inside: 20
# Outside: 20


# Q7
# Output:
# 10
# 25
# 10


# Q8
# Output:
# Python is easy


# Q9
# Output:
# 3


# Q10
# Output:
# 4


# Q11
# Output:
# NameError
# The loop does not execute, so count is never assigned a value.


# Q12
# Output:
# 8


# Q13
# Output:
# NameError
# The while loop does not execute, so result is never created.


# Q14
# Output:
# 2


# Q15
# Output:
# 25
# NameError: name 'result' is not defined
# result is a local variable and cannot be accessed outside the function.


# Q16
# Output:
# 40


# Q17
# Output:
# Inner: 20
# Outer: 50
# Global: 100


# Q18
# Output:
# Inner: 8
# Outer: 8


# Q19
def greet_student():
    student_name = "Rahul"
    print("Welcome to Python,", student_name + "!")

greet_student()
greet_student()


# Q20
def addition(a, b):
    print("Addition:", a + b)

def subtraction(a, b):
    print("Subtraction:", a - b)

def multiplication(a, b):
    print("Multiplication:", a * b)

def division(a, b):
    print("Division:", a / b)

addition(20, 10)
subtraction(20, 10)
multiplication(20, 10)
division(20, 10)


# Q21
def display_result(student_name, marks):
    percentage = (marks / 100) * 100
    print("Student Name:", student_name)
    print("Marks:", marks)
    print("Percentage:", percentage, "%")
    print()

display_result("Rahul", 85)
display_result("Priya", 90)
display_result("Amit", 78)


# Q22
visitor_count = 0

def record_visit():
    global visitor_count
    visitor_count += 1
    print("Visitor Count:", visitor_count)

record_visit()
record_visit()
record_visit()
record_visit()
record_visit()

print("Total Visitors:", visitor_count)


# Q23
total_amount = 0

def add_item(price):
    global total_amount
    total_amount += price
    print("Updated Total:", total_amount)

add_item(100)
add_item(200)
add_item(150)
add_item(250)

print("Final Bill:", total_amount)


# Q24
def celsius_to_fahrenheit(celsius):
    fahrenheit = (celsius * 9/5) + 32
    print(celsius, "Celsius =", fahrenheit, "Fahrenheit")

def fahrenheit_to_celsius(fahrenheit):
    celsius = (fahrenheit - 32) * 5/9
    print(fahrenheit, "Fahrenheit =", celsius, "Celsius")

celsius_to_fahrenheit(25)
celsius_to_fahrenheit(30)

fahrenheit_to_celsius(98)
fahrenheit_to_celsius(104)


# Q25
def find_largest(a, b, c):
    if a >= b and a >= c:
        largest = a
    elif b >= a and b >= c:
        largest = b
    else:
        largest = c

    print("Largest Number:", largest)

find_largest(10, 20, 30)
find_largest(45, 25, 15)
find_largest(50, 80, 60)


# Q26
def calculate_salary(basic_salary):
    hra = basic_salary * 0.20
    travel_allowance = basic_salary * 0.10
    gross_salary = basic_salary + hra + travel_allowance

    print("Basic Salary:", basic_salary)
    print("HRA:", hra)
    print("Travel Allowance:", travel_allowance)
    print("Gross Salary:", gross_salary)
    print()

calculate_salary(20000)
calculate_salary(30000)
calculate_salary(40000)


# Q27
attempt_count = 0

def record_attempt():
    global attempt_count
    attempt_count += 1
    print("Attempt Number:", attempt_count)

record_attempt()
record_attempt()
record_attempt()
record_attempt()

print("Final Attempt Count:", attempt_count)


# Q28
def login_system():
    correct_username = "admin"
    correct_password = "12345"

    def check_credentials(entered_username, entered_password):
        if entered_username == correct_username and entered_password == correct_password:
            print("Login successful")
        else:
            print("Invalid username or password")

    check_credentials("admin", "12345")
    check_credentials("user", "12345")
    check_credentials("admin", "wrong")

login_system()


# Q29
def bank_account():
    balance = 5000

    def show_balance():
        print("Current Balance:", balance)

    show_balance()

    balance = balance + 2000
    show_balance()

bank_account()


# Q30
def bank_account():
    balance = 5000

    def deposit(amount):
        nonlocal balance
        balance += amount
        print("Deposited:", amount)
        print("Current Balance:", balance)

    def withdraw(amount):
        nonlocal balance
        if amount <= balance:
            balance -= amount
            print("Withdrawn:", amount)
            print("Current Balance:", balance)
        else:
            print("Insufficient Balance")

    deposit(1000)
    withdraw(500)
    deposit(2000)
    withdraw(1500)

bank_account()


# Q31
def analyze_student(name, marks1, marks2, marks3):

    def calculate_total():
        total = marks1 + marks2 + marks3
        print("Total Marks:", total)
        return total

    def calculate_average():
        average = (marks1 + marks2 + marks3) / 3
        print("Average Marks:", average)
        return average

    def display_report():
        total = calculate_total()
        average = calculate_average()
        print("Student Name:", name)
        print("Total:", total)
        print("Average:", average)
        print()

    display_report()

analyze_student("Rahul", 80, 85, 90)
analyze_student("Priya", 90, 95, 88)


# Q32
def digital_wallet():
    balance = 1000

    def add_money(amount):
        nonlocal balance
        balance += amount
        print("Money Added:", amount)
        show_balance()

    def spend_money(amount):
        nonlocal balance
        if amount <= balance:
            balance -= amount
            print("Money Spent:", amount)
            show_balance()
        else:
            print("Insufficient Balance")

    def show_balance():
        print("Wallet Balance:", balance)

    add_money(500)
    add_money(1000)
    spend_money(300)
    spend_money(400)

digital_wallet()


# Q33
def electricity_bill(customer_name, units):
    electricity_charge = 0
    surcharge = 0
    final_bill = 0

    def calculate_charge():
        nonlocal electricity_charge

        if units <= 100:
            electricity_charge = units * 2
        elif units <= 200:
            electricity_charge = (100 * 2) + ((units - 100) * 3)
        else:
            electricity_charge = (100 * 2) + (100 * 3) + ((units - 200) * 5)

        return electricity_charge

    def calculate_surcharge():
        nonlocal surcharge
        surcharge = electricity_charge * 0.05
        return surcharge

    def display_bill():
        nonlocal final_bill

        calculate_charge()
        calculate_surcharge()

        final_bill = electricity_charge + surcharge

        print("Customer Name:", customer_name)
        print("Units Consumed:", units)
        print("Electricity Charge: ₹", electricity_charge)
        print("Surcharge: ₹", surcharge)
        print("Final Bill: ₹", final_bill)
        print()

    display_bill()

electricity_bill("Rahul", 80)
electricity_bill("Priya", 150)
electricity_bill("Amit", 250)


# Q34
def place_order(customer_name, price1, price2, price3):
    subtotal = 0
    discount = 0
    final_amount = 0

    def calculate_subtotal():
        nonlocal subtotal
        subtotal = price1 + price2 + price3
        return subtotal

    def apply_discount():
        nonlocal discount

        if subtotal >= 1000:
            discount = subtotal * 0.10
        else:
            discount = 0

        return discount

    def print_invoice():
        nonlocal final_amount

        calculate_subtotal()
        apply_discount()

        final_amount = subtotal - discount

        print("Customer Name:", customer_name)
        print("Subtotal: ₹", subtotal)
        print("Discount: ₹", discount)
        print("Final Amount: ₹", final_amount)
        print()

    print_invoice()

place_order("Rahul", 400, 350, 300)
place_order("Priya", 200, 300, 250)
place_order("Amit", 500, 600, 400)


# Q35
def attendance_tracker(name, total_classes, attended_classes):

    def mark_attendance():
        nonlocal attended_classes
        if attended_classes < total_classes:
            attended_classes += 1
            print("Attendance Marked Successfully")

    def calculate_percentage():
        percentage = (attended_classes / total_classes) * 100
        return percentage

    def display_status():
        percentage = calculate_percentage()

        print("Student Name:", name)
        print("Attended Classes:", attended_classes)
        print("Total Classes:", total_classes)
        print("Attendance Percentage:", percentage, "%")

        if percentage >= 75:
            print("Eligibility Status: Eligible")
        else:
            print("Eligibility Status: Not Eligible")

        print()

    mark_attendance()
    display_status()

    mark_attendance()
    display_status()

attendance_tracker("Rahul", 20, 14)
attendance_tracker("Priya", 20, 10)
