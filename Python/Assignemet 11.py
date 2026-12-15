# =====================================
# Level 1: Basic List Understanding
# =====================================

# 1.
accounts=[]
for i in range(0,3):
    costumer=list(map(int,input("Enter amount: ").split(",")))
accounts.append(costumer)

wealth=0
for i in range(len(accounts)):
    sum=0
    for j in range(len(accounts[i])):
        sum+=accounts[i][j]
    if sum>=wealth:
        wealth=sum
print(wealth)

# 2.
nums=[1,1,1,1]
count=0
for i in range(len(nums)):
 for j in range(len(nums)):
    if nums[i]==nums[j] and i<j:
        count+=1
print(count)

# 3.
nums=[1,2,3,4]
for i in range(len(nums)):
    for j in range(len(nums)):
        if nums[i]==nums[j]:
            result=True
        else:
            result=False
print(result)

# 4.
sentences = [
"alice and bob love practice",
"i think so too",
"this is great thanks very much"
]

max=0
for i in range(len(sentences)):
    word=sentences[i].split()
    length=len(word)
    if length>max:
        max=length
print(max)

# 5.
nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
large=0
for i in range(len(nums)):
    sum=0
    for j in range(i,len(nums)):
        sum+=nums[j]
        if sum>large:
           large=sum
print(large)

# 6.
