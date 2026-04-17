n = int(input())
exp = input().split()

res = int(exp[0])

for i in range(1, len(exp), 2):
    op = exp[i]
    num = int(exp[i+1])

    if op == '+':
        res += num
    elif op == '-':
        res -= num
    elif op == '*':
        res *= num
    elif op == '/':
        res //= num
    elif op == '%':
        res = ((res % num) + num) % num

print(res)