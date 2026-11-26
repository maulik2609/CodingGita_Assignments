# Question - 1
def display_welcome():
    print("================================")
    print("   Welcome to Python Programming")
    print("       Let's learn Functions!")
    print("================================")

display_welcome()
display_welcome()
display_welcome()


# Question - 2
def display_student_card(name, age, course):
    print("+--------------------------------+")
    print("|         STUDENT CARD           |")
    print("+--------------------------------+")
    print("| Name  :", name)
    print("| Age   :", age)
    print("| Course:", course)
    print("+--------------------------------+")

display_student_card("Rahul", 18, "B.Tech")
display_student_card("Priya", 19, "BCA")
display_student_card("Aman", 20, "B.Sc")


# Question - 3
def calculate_square(number):
    print("Square:", number * number)

def calculate_cube(number):
    print("Cube:", number * number * number)

def calculate_double(number):
    print("Double:", number * 2)

calculate_square(2)
calculate_cube(2)
calculate_double(2)

calculate_square(4)
calculate_cube(4)
calculate_double(4)

calculate_square(5)
calculate_cube(5)
calculate_double(5)


# Question - 4
def calculate_simple_interest(principal, rate, time):
    si = principal * rate * time / 100
    amount = principal + si

    print("Principal:", principal)
    print("Rate:", rate, "%")
    print("Time:", time, "years")
    print("Simple Interest:", si)
    print("Total Amount:", amount)
    print()

calculate_simple_interest(5000, 5, 2)
calculate_simple_interest(10000, 7, 3)
calculate_simple_interest(2500, 4, 1)


# Question - 5
def check_even_odd(number):
    if number % 2 == 0:
        print(number, "is an Even number.")
    else:
        print(number, "is an Odd number.")

check_even_odd(12)
check_even_odd(7)
check_even_odd(0)
check_even_odd(-5)


# Question - 6
def find_largest(number_1, number_2):
    if number_1 > number_2:
        return number_1
    else:
        return number_2

result = find_largest(25, 40)
print("Largest number:", result)

result = find_largest(90, 15)
print("Largest number:", result)

result = find_largest(12, 12)
print("Largest number:", result)

result = find_largest(-5, -2)
print("Largest number:", result)


# Question - 7
def celsius_to_fahrenheit(celsius):
    return (9 / 5) * celsius + 32

def fahrenheit_to_celsius(fahrenheit):
    return (5 / 9) * (fahrenheit - 32)

fahrenheit = celsius_to_fahrenheit(0)
print(fahrenheit)

fahrenheit = celsius_to_fahrenheit(25)
print(fahrenheit)

fahrenheit = celsius_to_fahrenheit(100)
print(fahrenheit)

celsius = fahrenheit_to_celsius(32)
print(celsius)

celsius = fahrenheit_to_celsius(68)
print(celsius)

celsius = fahrenheit_to_celsius(98.6)
print(celsius)


# Question - 8
def calculate_sum_1(a, b):
    print(a + b)

def calculate_sum_2(a, b):
    return a + b

result_1 = calculate_sum_1(10, 20)
result_2 = calculate_sum_2(10, 20)

print("Result from first function:", result_1)
print("Result from second function:", result_2)

# First function does not return a value.
# The first variable contains None because print() only displays the value.
# The second function returns a value using return.


# Additional Test Cases
result_1 = calculate_sum_1(5, 7)
result_2 = calculate_sum_2(5, 7)

print("Result from first function:", result_1)
print("Result from second function:", result_2)

result_1 = calculate_sum_1(100, 250)
result_2 = calculate_sum_2(100, 250)

print("Result from first function:", result_1)
print("Result from second function:", result_2)


# Question - 9
def calculate_result(mark_1, mark_2, mark_3, mark_4, mark_5):
    total = mark_1 + mark_2 + mark_3 + mark_4 + mark_5
    percentage = total / 5
    return total, percentage

total, percentage = calculate_result(75, 80, 65, 90, 70)
print("Total Marks:", total)
print("Percentage:", percentage, "%")

total, percentage = calculate_result(50, 60, 55, 65, 70)
print("Total Marks:", total)
print("Percentage:", percentage, "%")

total, percentage = calculate_result(100, 95, 90, 85, 80)
print("Total Marks:", total)
print("Percentage:", percentage, "%")


# Question - 10
def rectangle_details(length, breadth):
    area = length * breadth
    perimeter = 2 * (length + breadth)
    return area, perimeter

area, perimeter = rectangle_details(10, 5)
print("Area:", area)
print("Perimeter:", perimeter)

area, perimeter = rectangle_details(8, 4)
print("Area:", area)
print("Perimeter:", perimeter)

area, perimeter = rectangle_details(7, 7)
print("Area:", area)
print("Perimeter:", perimeter)


# Question - 11
def greet_user(name, message="Welcome to Python!"):
    print("Hello", name + "!")
    print(message)

greet_user("Rahul", "Good Morning!")
print()

greet_user("Priya")
print()

greet_user("Aman", message="Keep Learning!")
print()

greet_user("Neha", "Happy Learning!")


# Question - 12
def calculate_electricity_bill(units, rate=7):
    bill = units * rate
    return bill

bill_1 = calculate_electricity_bill(100)
bill_2 = calculate_electricity_bill(150, 8)
bill_3 = calculate_electricity_bill(rate=6, units=200)

print("Bill 1:", bill_1)
print("Bill 2:", bill_2)
print("Bill 3:", bill_3)


# Question - 13
def calculate_salary(basic_salary, bonus=2000, deduction=500):
    final_salary = basic_salary + bonus - deduction
    return final_salary

salary_1 = calculate_salary(25000)
salary_2 = calculate_salary(25000, 3000)
salary_3 = calculate_salary(25000, 3000, 1000)
salary_4 = calculate_salary(basic_salary=25000, deduction=800, bonus=4000)

print(salary_1)
print(salary_2)
print(salary_3)
print(salary_4)




# Question - 14
def count_digits(number):
    count = 0

    if number == 0:
        return 1

    if number < 0:
        number = -number

    while number > 0:
        number = number // 10
        count = count + 1

    return count

count = count_digits(4826)
print("Total digits:", count)

print(count_digits(7))
print(count_digits(4826))
print(count_digits(90000))
print(count_digits(0))


# Question - 15
def sum_of_digits(number):
    total = 0

    if number < 0:
        number = -number

    while number > 0:
        digit = number % 10
        total = total + digit
        number = number // 10

    return total

result = sum_of_digits(482)
print("Sum of digits:", result)

print(sum_of_digits(123))
print(sum_of_digits(482))
print(sum_of_digits(9005))
print(sum_of_digits(7))


# Question - 16
def reverse_number(number):
    reverse = 0

    if number < 0:
        number = -number

    while number > 0:
        digit = number % 10
        reverse = reverse * 10 + digit
        number = number // 10

    return reverse

result = reverse_number(4826)
print("Reversed number:", result)

print(reverse_number(123))
print(reverse_number(4826))
print(reverse_number(900))
print(reverse_number(7))


# Question - 17
def is_palindrome(number):
    original = number
    reverse = 0

    if number < 0:
        return False

    while number > 0:
        digit = number % 10
        reverse = reverse * 10 + digit
        number = number // 10

    if original == reverse:
        return True
    else:
        return False

result = is_palindrome(121)
print(result)

print(is_palindrome(121))
print(is_palindrome(1331))
print(is_palindrome(123))
print(is_palindrome(7))


# Question - 18
def is_prime(number):
    if number <= 1:
        return False

    i = 2

    while i < number:
        if number % i == 0:
            return False
        i = i + 1

    return True

result = is_prime(17)
print(result)

print(is_prime(2))
print(is_prime(17))
print(is_prime(21))
print(is_prime(1))
print(is_prime(0))


# Question - 19
def display_primes(start, end):
    count = 0

    print("Prime numbers:", end=" ")

    for number in range(start, end + 1):
        if number > 1:
            i = 2
            prime = True

            while i < number:
                if number % i == 0:
                    prime = False
                    break
                i = i + 1

            if prime:
                print(number, end=" ")
                count = count + 1

    if count == 0:
        print("No prime numbers", end="")

    print()
    print("Total prime numbers:", count)

display_primes(1, 10)
display_primes(10, 30)
display_primes(20, 25)
display_primes(14, 16)


# Question - 20
def display_student_report(name, mark_1, mark_2, mark_3):
    total = mark_1 + mark_2 + mark_3
    percentage = total / 3

    if percentage >= 40:
        result = "PASS"
    else:
        result = "FAIL"

    print("================================")
    print("         STUDENT REPORT")
    print("================================")
    print("Name       :", name)
    print("Subject 1  :", mark_1)
    print("Subject 2  :", mark_2)
    print("Subject 3  :", mark_3)
    print("--------------------------------")
    print("Total      :", total, "/ 300")
    print("Percentage :", round(percentage, 2), "%")
    print("Result     :", result)
    print("================================")
    print()

display_student_report("Rahul", 75, 80, 65)
display_student_report("Priya", 35, 45, 40)
display_student_report("Aman", 20, 30, 25)
display_student_report("Neha", 100, 100, 100)