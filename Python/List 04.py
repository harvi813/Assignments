# ==========================================
# LEVEL 1: BASIC LIST UNDERSTANDING
# ==========================================

# Q1. Richest Customer Wealth

accounts = [[1, 2, 3], [3, 2, 1]]

max_wealth = 0

for customer in accounts:
    total = 0

    for amount in customer:
        total += amount

    if total > max_wealth:
        max_wealth = total

print(max_wealth)


# Q2. Count Matching Pairs

nums = [1, 2, 3, 1, 1, 3]

count = 0

for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] == nums[j]:
            count += 1

print(count)


# Q3. Contains Duplicate

nums = [1, 2, 3, 1]

duplicate = False

for i in range(len(nums)):
    for j in range(i + 1, len(nums)):
        if nums[i] == nums[j]:
            duplicate = True

print(duplicate)


# Q4. Maximum Number of Words Found in Sentences

sentences = [
    "alice and bob love practice",
    "i think so too",
    "this is great thanks very much"
]

max_words = 0

for sentence in sentences:
    words = sentence.split()
    count = len(words)

    if count > max_words:
        max_words = count

print(max_words)


# Q5. Find the Largest Sum of Neighbouring Numbers

nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]

max_sum = nums[0]

for i in range(len(nums)):
    current_sum = 0

    for j in range(i, len(nums)):
        current_sum += nums[j]

        if current_sum > max_sum:
            max_sum = current_sum

print(max_sum)


# ==========================================
# LEVEL 2: INDEXING AND BASIC LIST OPERATIONS
# ==========================================

# Q6. Create a New List Using Index Values

nums = [0, 2, 1, 5, 3, 4]

ans = []

for i in range(len(nums)):
    value = nums[i]
    ans.append(nums[value])

print(ans)


# Q7. Concatenation of Array

nums = [1, 2, 1]

ans = nums + nums

print(ans)


# Q8. Running Sum of 1D Array

nums = [1, 2, 3, 4]

ans = []
total = 0

for num in nums:
    total += num
    ans.append(total)

print(ans)


# Q9. Move Zeroes

nums = [0, 1, 0, 3, 12]

ans = []
zero_count = 0

for num in nums:
    if num != 0:
        ans.append(num)
    else:
        zero_count += 1

for i in range(zero_count):
    ans.append(0)

print(ans)


# Q10. Remove Element

nums = [3, 2, 2, 3]
val = 3

ans = []

for num in nums:
    if num != val:
        ans.append(num)

print(ans)


# ==========================================
# LEVEL 3: MORE LIST LOGIC AND COMPARISON
# ==========================================

# Q11. Shuffle the Array

nums = [2, 5, 1, 3, 4, 7]
n = 3

ans = []

for i in range(n):
    ans.append(nums[i])
    ans.append(nums[i + n])

print(ans)


# Q12. Kids With the Greatest Number of Candies

candies = [2, 3, 5, 1, 3]
extraCandies = 3

maximum = max(candies)

ans = []

for candy in candies:
    if candy + extraCandies >= maximum:
        ans.append(True)
    else:
        ans.append(False)

print(ans)


# Q13. Count Smaller Numbers

nums = [8, 1, 2, 2, 3]

ans = []

for i in range(len(nums)):
    count = 0

    for j in range(len(nums)):
        if nums[j] < nums[i]:
            count += 1

    ans.append(count)

print(ans)


# Q14. Find Numbers with Even Number of Digits

nums = [12, 345, 2, 6, 7896]

count = 0

for num in nums:
    digits = len(str(num))

    if digits % 2 == 0:
        count += 1

print(count)


# Q15. Plus One

digits = [9, 9, 9]

for i in range(len(digits) - 1, -1, -1):

    if digits[i] < 9:
        digits[i] += 1
        break

    else:
        digits[i] = 0

else:
    digits.insert(0, 1)

print(digits)


# ==========================================
# LEVEL 4: SLIGHTLY MORE CHALLENGING
# ==========================================

# Q16. Remove Duplicates from Sorted Array

nums = [0, 0, 1, 1, 1, 2, 2, 3, 3, 4]

ans = []

for num in nums:
    if len(ans) == 0 or num != ans[-1]:
        ans.append(num)

print(ans)


# Q17. Merge Sorted Array

nums1 = [1, 2, 3, 0, 0, 0]
m = 3

nums2 = [2, 5, 6]
n = 3

ans = []

for i in range(m):
    ans.append(nums1[i])

for i in range(n):
    ans.append(nums2[i])

ans.sort()

print(ans)


# Q18. Make Pairs and Get the Largest Total

nums = [1, 4, 3, 2]

nums.sort()

total = 0

for i in range(0, len(nums), 2):
    total += nums[i]

print(total)


# Q19. Two Sum

nums = [2, 7, 11, 15]
target = 9

ans = []

for i in range(len(nums)):
    for j in range(i + 1, len(nums)):

        if nums[i] + nums[j] == target:
            ans.append(i)
            ans.append(j)
            break

    if len(ans) > 0:
        break

print(ans)


# Q20. Find the Balance Position

nums = [1, 7, 3, 6, 5, 6]

pivot = -1

for i in range(len(nums)):

    left_sum = 0
    right_sum = 0

    for j in range(i):
        left_sum += nums[j]

    for j in range(i + 1, len(nums)):
        right_sum += nums[j]

    if left_sum == right_sum:
        pivot = i
        break

print(pivot)
