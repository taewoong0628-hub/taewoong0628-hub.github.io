# r = 5
# pi = 3.14 
# result=r*r*pi
# print('넓이는 %d * %d * %.2f = %.1f '%(r,r,pi,result))

# 컨트롤 슬래시 주석처리 

# r=5
# pi=3.14
# result=r*r*pi
# print('넓이는 {0:}*{0:}*{1:.2f}={2:.1f}'.format(r,pi,result))

# r=5
# pi=3.14
# result=r*r*pi
# print(f'넓이는 {r}*{r}*{pi}={result}')

# golden_ratio=1.61804
# print(f'소수 첫째 자리까지 출력 : {golden_ratio:.1f}')
# print(f'소수 둘째 자리까지 출력 : {golden_ratio:.2f}')
# print(f'소수 셋째 자리까지 출력 : {golden_ratio:.3f}')
# print(f'소수 넷째 자리까지 출력 : {golden_ratio:.4f}')

# s1 = input('입력>>')
# s1 = int(s1)
# print(s1,' x2 = ', s1+s1)

# egg=input("계란은 몇개?")
# print(egg, type(egg))

# egg=int(egg)
# print(egg, type(egg))

# attack=input("공격력은?")
# scale=input("배율은?")
# attack=int(attack)
# scale=int(scale)
# print("데미지는", attack*scale)

# attack=input("공격력은?")
# scale=input("배율은?")
# attack=float(attack)
# scale=float(scale)
# print("데미지는", attack*scale)

# minute=input("분은 입력하세요:")
# minute=int(minute)
# second=60*minute
# text = str(minute)+"분=" + str(second)+"초"
# print(text)

# nickname=input("닉네임을 입력하세요:")
# print('환영합니다'+nickname+'님!')

# number=input("실수를 입력하세요:")
# number=float(number)
# n=number*10
# print(f'{n:.3f}')

# n1=input("첫번쨰 숫자를 입력하세요 :")
# n2=input("두번쨰 숫자를 입력하세요 :")
# n3=input("세번쨰 숫자를 입력하세요 :")
# n1=int(n1)
# n2=int(n2)
# n3=int(n3)
# print(n1+n2+n3)

# r=input("반지름을 입력하세요 :")
# r=int(r)
# nu=(r*r*3.14)
# nuu=(r*2*3.14)
# print(f'원의 넓이는{nu:.1f}')
# print(f'원의 둘레 길이는{nuu:.1f}')

# n1=input("윗변을 입력하세요:")
# n2=input("밑변을 입력하세요:")
# n3=input("높이를 입력하세요:")
# n1=int(n1)
# n2=int(n2)
# n3=int(n3)
# result=float((n1+n2)*n3/2)
# print(f'사다리꼴 넓이는{result:.1f}')

# =nut1='밤양갱'
# nut2='달디단 밤양갱'
# nut3=""" 달디달고 달디달고,
# 달디단 밤양갱 밤양갱 
# 내가 먹고 싶었던 건 
# 달디단, 밤양갱, 밤양갱이야"""
# print(nut1+nut2+nut3)

# sweat='달디'
# sweat2= sweat*10
# number=255
# message=sweat2+''+'단 밤양갱'+str(number)+'개'
# print(message)

# line="="*20
# header="밤양갱 대박 세일"
# fooster="놓치지마세요!"
# message= line+"\n"+header+"\n"+line+"\n"+fooster+"\n"+line

# print(message)

# print( "\", \'는 따옴표의 대체 기호입니다.")
# print("\\n은 줄바꿈의 대체 기호입니다.")

# id=input("아이디:")
# password=input("비밀번호:")
# message='당신의 아이디는 "' +   id +'"이며, 비밀번호는 "'+ str(password)+'"입나다.'
# #message='당신의 아이디는 \"' + id +' \"이며, 비밀번호는 \"'+ str(password) + "\"입니다."
# print(message)

# word="문자열과 인덱스"

# print(word[0])
# print(word[3])
# print(word[5])
# print(word[-1])

# word="슬라이싱으로 다양하게 문자를 잘라봅시다"

# print(word[0:4])
# print(word[7:9])
# print(word[5: ])
# print(word[:12])
# print(word[::3 ])
# print(word[::-3])

# snack="떡볶이 순대 튀김"

# setmenu = snack[0]+ snack[4]+snack[7]

# print(setmenu)

# song = "록도닳 고르마 이산두백 과물해동"

# reverse=song[::-1]

# print(reverse)

# word="부분만 바꾸려고 하면 에러가 나요"
# print(word)

# word="수"
# word="새로 만들어 덮어쓰기는 가능"
# print(word)

# song="동해물과 백두산이 마르고 닳도록" 

# part_song=song[:4]
# print(part_song)
# part_song=song[5:13]
# print(part_song)
# part_song=song[14:]
# print(part_song)

# word=input("문자열을 입력하세요:")
# print(word[1:15:2])

# number=input("주민번호를 입력하세요(-포함): ")
# print(number[2:6])

# code="타파에벅서이썬스나짱만스"
# print(code[11] + code[0] +code[3] +code[7] +code[2] +code[4]+code[10] +code[8])

# song="동해물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세. 무궁화 삼천리 화려 강산 대한 사람, 대한으로 길이 보전하세." 
# print(song[33:35]+"\n"+song[-3:-1])

# song="동해물과 백두산이 마르고 닳도록 하느님이 보우하사 우리나라 만세. 무궁화 삼천리 화려 강산 대한 사람, 대한으로 길이 보전하세." 
# print(song[0:47])
# song="강세 대한사람, 대한으로 길이 보전하세."
# print(song[:])

# str1="파이썬, c언어,HTML/CSS, JAVA"
# logic1="파이썬" in str1
# print(logic1)
# logic2="C#" in str1
# print(logic2)

# poison="이 파이썬 문장에는 독이 있어!"
# print("독" in poison)
# print("약" not in poison)

# number=12345678
# print(1 in number)

# number="12345678"
# print(1 in number)

# print("1" in number)

# message="다른 연산자끼리 섞어쓰는 것도 가능해."
# print("연산자" in message[2:10])
# print("연산자" not in "정말 다양한 방법으로"+"연산자를 쓸 수 있어")

# bab="국밥 컵밥 초밥 김밥 비빔밥"
# print("가장 앞에 있는 밥은"+str(bab.find("밥"))+"번쨰!")
# print("가장 뒤에 있는 밥은"+str(bab.rfind("밥"))+"번째!")

# eng="FunnyPython"
# kor="신나는파이썬"
# blank=" B L A N K"
# print(eng.isalpha())
# print(kor.isalpha())
# print(blank.isalpha())

# num="20240505"
# date="2024.05.05"
# print(num.isnumeric())
# print(date.isnumeric())

# bean="강낭콩 옆 빈 콩깍지는 완두콩 깐 빈 콩깍지고 완두콩 옆 빈 콩깍지는 강낭콩 깐 빈 콩깍지다."
# print("첫번쨰 완두콩은 "+str(bean.find("완두콩"))+"번쨰에 있습니다."+"두번쨰 완두콩은 "+str(bean.rfind("완두콩"))+"번쨰에 있습니다.")

# email=input("이메일을 입력해주세요:")
# print(email[0:email.find("@")])


# bean="강낭콩 옆 빈 콩깍지는 완두콩 깐 빈 콩깍지고 완두콩 옆 빈 콩깍지는 강낭콩 깐 빈 콩깍지다."
# print(bean[(bean.find("완두콩")):(bean.find("콩깍지")+3)] + "\n" +bean[(bean.rfind("강낭콩")):(bean.rfind("콩깍지")+3)])