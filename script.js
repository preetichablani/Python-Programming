const PROGRAMS = [
{
title:"Electricity Bill Calculator",
code:`print("Electricity Bill Calculator")
print("-" * 40)
print("Enter Details --")
c_name=input("Enter Customer Name --")
u=int(input("Enter Units --"))
print("-" * 40)
mc=0
uc1=uc2=uc3=uc4=0
if u>=0 and u<=50:
   uc1=0
   mc=200
elif u>=51 and u<=150:
   uc1=50
   uc2=u-50
   mc=250
elif u>=151 and u<=250:
   uc1=50
   uc2=100
   uc3=u-150
   mc=300
elif u>=251:
   uc1=50
   uc2=100
   uc3=100
   uc4=u-250
   mc=400
print("-" * 40)
print("Electricity Bill Calculator")
print("-" * 40)
print(f"Customer Name -- {c_name}")
print(f"Units -- {u} units")
print("-" * 40)
print(f"Category1 ({uc1}) @ 4.25 - Rs. {uc1 * 4.25}")
print(f"Category2 ({uc2}) @ 5.75 - Rs. {uc2 * 5.75}")
print(f"Category3 ({uc3}) @ 7.00 - Rs. {uc3 * 7.00}")
print(f"Category4 ({uc4}) @ 8.25 - Rs. {uc4 * 8.25}")
print(f"\\nMeter Charges @ {u} Rs. {mc}")
print("-" * 40)
uc=(uc1*4.25)+(uc2*5.75)+(uc3*7)+(uc4*8.25)
print(f"Total Meter Unit Amount, Unit @ {u} and Charge Rs. {uc}")
print(f"Net Bill Amount -- Rs. {mc+uc}")
print(f"Net Bill Amount -- Rs. {round(mc+uc)}")`
},
{
title:"Five Digit Number Digit Sum",
code:`n = None
while True:
   n=int(input("Enter a number --"))
   if len(str(n)) != 5:
       print("You enter wrong input -- please re-enter")
   else:
       break
s=tmp=n
while True:
   n=s
   s=0
   while n>0:
       s=s+(n%10)
       n=n//10
   if len(str(s))==1:
       break
print(f"Sum of {tmp} digits are -- {s}")`
},
{
title:"Prime, Perfect, Armstrong and Palindrome",
code:`def primeNumber():
  print("Prime Number Calculator -- ")
  n=int(input("Enter Your Number -- "))
  c=0
  i=2
  while i<=n:
     if n%i==0:
        c=c+1
     i=i+1
  if c==1:
     print(f"\\nNumber {n} is Prime Number\\n")
  else:
     print(f"\\nNumber {n} is Not Prime Number\\n")

def perfectNumber():
  print("Perfect Number Calculator -- ")
  n=int(input("Enter Your Number -- "))
  c=0
  i=1
  while i<=(n//2):
     if n%i==0:
        c=c+i
     i=i+1
  if c==n:
     print(f"\\nNumber {n} is Perfect\\n")
  else:
     print(f"\\nNumber {n} is Not Perfect\\n")

def armstrongNumber():
  print("Armstrong Number Calculator -- ")
  n=int(input("Enter Your Number -- "))
  c=0
  tmp=n
  while n>0:
     c=c+((n%10)**len(str(tmp)))
     n=n//10
  if c==tmp:
     print(f"\\nNumber {tmp} is Armstrong Number\\n")
  else:
     print(f"\\nNumber {tmp} is Not Armstrong Number\\n")

def palindromeNumber():
  print("Palindrome Number Calculator -- ")
  n=int(input("Enter Your Number -- "))
  if str(n)==str(n)[::-1]:
     print(f"\\nNumber {n} is Palindrome\\n")
  else:
     print(f"\\nNumber {n} is Not Palindrome\\n")

print("Number Calculator -- ")
print("1.Prime Number")
print("2.Perfect Number")
print("3.Armstrong Number")
print("4.Palindrome Number")
choice=input("Enter Your Choice..")
if choice=="1": primeNumber()
elif choice=="2": perfectNumber()
elif choice=="3": armstrongNumber()
elif choice=="4": palindromeNumber()`
},
{
title:"String Operations",
code:`s=input("Enter a String -- ")
print("-----String Operations-----")
print("s. Show Original")
print("a. Convert all data into uppercase")
print("b. Convert all data into lowercase")
print("c. Convert first letter into upper case")
print("d. Convert first letter of each word into capital letter")
print("e. Convert last letter of each word into capital letter")
print("f. Convert into toggle case")
print("g. Print max and min length")
print("h. Find number of words from string")
c=input("Choose Any One of Them...").lower()
if c=='s':
 print("String is --",s)
elif c=='a':
 print("After Conversion into UpperCase --",s.upper())
elif c=='b':
 print("After Conversion into lowerCase --",s.lower())
elif c=='c':
 t=list(s.lower()); t[0]=t[0].upper()
 print("String is --","".join(t))
elif c=='d':
 t=list(s)
 for i in range(len(t)):
  if i==0 or t[i-1]==' ': t[i]=t[i].upper()
 print("String is --","".join(t))
elif c=='e':
 t=list(s)
 for i in range(len(t)):
  if i==len(t)-1 or t[i+1]==' ': t[i]=t[i].upper()
 print("String is --","".join(t))
elif c=='f':
 print("String is --",s.swapcase())
elif c=='g':
 words=s.split(" ")
 print("Max Length is --",max(map(len,words)))
 print("Min Length is --",min(map(len,words)))
elif c=='h':
 print("Number of words in string is --",s.count(" ")+1)`
},
{
title:"Pattern Printing",
code:`def Pattern1(N):
  X=1
  print("Print Pattern 1\\n")
  for i in range(1,N+1):
     X=i
     for j in range(1,N+1):
        print(f"{X} ",end="")
        X=X+1 if j<(N+i-1) else X-1
     print()

def Pattern2(N):
  print("Print Pattern 2\\n")
  for i in range(1,N+1):
    for j in range(1,i+1): print(f"{j} ",end="")
    print()

def Pattern3(N):
  print("Print Pattern 3\\n")
  for i in range(1,N+1):
    print(" "*(N-i),end="")
    for j in range(1,i+1): print(f"{j} ",end="")
    print()

def Pattern4(N):
  print("Print Pattern 4\\n")
  for i in range(1,N+1):
     X=1
     for j in range(1,N+N):
        print(f"{X} " if j<=i or j>=(N+N-i) else " ",end="")
        X=X+1 if j<i else X-1 if j>=(N+N-i) else X
     print()

def Pattern5(N):
  print("Print Pattern 5\\n")
  X=N
  for i in range(1,N+N):
    for j in range(1,X+1): print(f"{j} ",end="")
    X=X-1 if i<N else X+1
    print()

def Pattern6(N):
  print("Print Pattern 6\\n")
  X=1; S=N-1
  for i in range(1,N+N):
    print(" "*S,end="")
    for j in range(1,X+1): print("X ",end="")
    X=X+1 if i<N else X-1
    S=S-1 if i<N else S+1
    print()

print("Pattern Printer Application")
for k in range(1,7): print(f"{k}.Pattern {k}")
c=input("Choose pattern -- ")
if c in "123456":
 [Pattern1,Pattern2,Pattern3,Pattern4,Pattern5,Pattern6][int(c)-1](5)`
},
{
title:"List Pattern and Column Sum",
code:`l=list(map(int,input("Enter no:").split(",")))
o=[0 for i in range(len(l))]
m=max(l)
print(l)
print("-"*(len(l)*3))
for i in range(1,m+1):
   for j in range(len(l)):
      print(str(i) if i<=l[j] else " ",end=" ")
      o[j]=o[j]+i if i<=l[j] else o[j]
   print()
print("-"*(len(l)*3))
print(o)
print("\\nPattern B")
for i in range(1,m+1):
   for j in range(len(l)):
      print("X" if i>(m-l[j]) else " ",end=" ")
   print()`
},
{
title:"Shift Zeros to End",
code:`l=[1,5,0,4,5,0,-1,0,7,-1]
print("Original List Elements -- \\n")
print(l)
for i in range(len(l)):
   if l[i]==0:
       t=l[i]
       for j in range(i,len(l)-1):
          l[j]=l[j+1]
       l[len(l)-1]=t
print("\\nAfter Shifting Zeros to End , Elements are -- \\n")
print(l)`
},
{
title:"Reverse Each Word",
code:`s=input("Enter multiword string -- ")
print("Original String -- \\n")
print(s)
print("\\nReverse All Words Available in their Position With Pre-define Functions - \\n")
t=s.split(" "); s2=[]
for i in t:
  s1=list(i); s1=reversed(s1); s2.append("".join(s1))
revString=" ".join(s2)
print(f"\\nString is -- {revString}\\n")
print("\\nReverse All Words Available in their Position Without Pre-define Functions - \\n")
t=s.split(" ")
for i in range(len(t)):
 t[i]=t[i][::-1]
revString=" ".join(t)
print(f"\\nString is -- {revString}\\n")`
},
{
title:"Rotate List by K Positions",
code:`l=[1,2,3,4,5,6,7,8,9,10]
print("Original List -- \\n")
print(l)
K=int(input("Enter K -- "))
for i in range(1,K+1):
   t=l[0]
   for j in range(len(l)-1): l[j]=l[j+1]
   l[len(l)-1]=t
print("After Reverse K Elements in Reverse Order List is -- \\n")
print(l)`
},
{
title:"Sum Numbers and Count Words",
code:`s=input("Enter a string with numbers and words -- ")
t=s.split(" ")
sumN=0
countWords=0
for i in t:
  if i.isdigit(): sumN=sumN+int(i)
  else: countWords=countWords+1
print(f"String is -- {s}")
print("Sum and Count Number and Words in String")
print(f"Sum of Numbers -- {sumN}")
print(f"Count Words -- {countWords}")`
},
{
title:"Regex Validation",
code:`import re
def emailValidator():
  data=input("Enter Mailid to check....")
  if re.match(r"\\w+@+\\w+\\.+\\w+",data):
   print(f"Enter {data} is Valid Email ID")
  else:
   print(f"Email {data} is Not Valid Email ID")
def mobileNumberValidator():
  data=input("Enter Mobile Number with Country code to check....")
  if re.match(r"^\\+[1-9]+\\-\\d{10}$",data):
   print(f"Phone Number {data} is Valid Phone")
  else:
   print(f"Phone Number {data} is Not Valid Phone Number")
def perfectPasswordValidator():
  data=input("Enter Password to check....")
  if re.match(r"^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[@#$%&_])[a-zA-Z0-9@#$%&_]{8,}$",data):
   print(f"Password {data} is Valid Password")
  else:
   print(f"Password {data} is Not Valid Password")
print("Regex Expresion Check Module..")
print("1.Email Validation\\n2.Phone Number With Country Code validation\\n3.Password Validator")
c=input("Choose -- ")
if c=='1': emailValidator()
elif c=='2': mobileNumberValidator()
elif c=='3': perfectPasswordValidator()`
},
{
title:"Student Dictionary",
code:`stud_detail={
  1:{"ID":101,"name":"Preeti Chablani","class":"BCA","PY":75,"CG":90,"AI":67,"IOT":89},
  2:{"ID":102,"name":"Bhavika Sewani","class":"BBA","PY":57,"CG":78,"AI":71,"IOT":35},
  3:{"ID":103,"name":"Hitesh Bansiwal","class":"B.Com","PY":76,"CG":40,"AI":77,"IOT":49},
  4:{"ID":104,"name":"Honey Sadnani","class":"B.Voc","PY":65,"CG":96,"AI":87,"IOT":63},
  5:{"ID":105,"name":"Deepika Sharma","class":"Graphics","PY":61,"CG":30,"AI":68,"IOT":77}
}
def details(row,more=False):
  TOT=row['PY']+row['AI']+row['CG']+row['IOT']
  PER=TOT/400*100
  DIV="First" if PER>=60 else "Second" if PER>=48 else "Third" if PER>=36 else "Fail"
  print(f"{row['ID']} {row['name']} {row['class']}")
  print(row['PY'],row['CG'],row['AI'],row['IOT'])
  if more: print(TOT,PER,"%",DIV)
print("Student Details Assignment")
print("1.Show All Student Details")
print("2.Show Student Details with percentage , total and division")
print("3.Show Individual Student Details")
print("4.Show Class Wise Student Details")
c=input("Choose -- ")
if c in ('1','2'):
  for row in stud_detail.values():
    details(row,c=='2')
    print("-"*40)
elif c=='3':
  var=input("Enter student Id for print detail --")
  found=False
  for row in stud_detail.values():
    if row['ID']==int(var): details(row,True); found=True
  if not found: print("Data Not Found")
elif c=='4':
  var=input("Enter student Class for print detail --")
  found=False
  for row in stud_detail.values():
    if row['class']==var: details(row,True); found=True
  if not found: print("Data Not Found")`
},
{
title:"Duplicate, Missing, Sort and Rotate List",
code:`def findDuplicate():
  l=[7,2,10,4,5,4,1,8,3,2]
  print("Find Duplicate Element -- \\n")
  print("Original List Element --",l)
  t1=[]
  print("Duplicate Elements are -- ",end="")
  for i in l:
     if l.count(i)!=1 and t1.count(i)==0:
         print(i,end=" "); t1.append(i)
def findMissingElements():
  l=[1,2,4,5,7,9,10,11,12,14,15]
  print("Original List Element --",l)
  l=list(set(sorted(l))); t1=l[0]; i=0; out=[]
  while i<len(l):
     if l[i]!=t1: out.append(t1); i=i-1
     t1=t1+1; i=i+1
  print("Missing Numbers in List are --",out)
def ShowAscDesc():
  l=[7,2,10,4,5,4,1,8,3,2]
  print("Original List Element --",l)
  l=list(sorted(l))
  print("List Elements in Ascending Order --",l)
  l=l[::-1]
  print("List Elements in Descending Order --",l)
def rotateListByK():
  l=[1,2,3,4,5,6,7,8,9,10]; K=3
  print("Original List Element --",l)
  print("Value of K --",K)
  for i in range(1,K+1):
     t1=l[0]; l.pop(0); l.append(t1)
  print("After Rotation List Elements are --",l)
print("-----List Operations-----")
print("a. Find Duplicate Elements\\nb. Find All Missing Elements\\nc. Sort List In Ascending And Descending Order\\nd. Rotate List By K Position")
c=input("Choose -- ").lower()
if c=='a': findDuplicate()
elif c=='b': findMissingElements()
elif c=='c': ShowAscDesc()
elif c=='d': rotateListByK()`
},
{
title:"Alphabet Position and Vowels",
code:`s=input("Enter a String -- ")
def findCharacterPosition():
  t=s.upper(); j=0; disp=[]
  for i in t:
     if 65<=ord(i)<=90: print(f"{s[j]} --- {ord(i)-64}")
     else: disp.append(i)
     j=j+1
  print(f"\\n\\nDiscard Letters of the String are -- {disp}")
def printAstrickOnCharacterPosition():
  t=s.upper(); j=0; disp=[]
  for i in t:
    if 65<=ord(i)<=90:
      print(f"{s[j]} --- {ord(i)-64:^3} --> {' '*(ord(i)-65)}*")
    else: disp.append(i)
    j=j+1
  print(f"\\n\\nDiscard Letters of the String are -- {disp}")
def sumOfCharacterPosition():
  t=s.upper(); j=0; disp=[]; total=0
  for i in t:
     if 65<=ord(i)<=90:
        print(f"{s[j]} --- {ord(i)-64:^3}")
        total+=(ord(i)-64)
     else: disp.append(i)
     j=j+1
  print(f"\\n\\nSum of each Letter Alphabatic Position are -- {total}")
  print(f"\\n\\nDiscard Letters of the String are -- {disp}")
def countVowels():
  t=s.upper()
  print(f"String is -- {s}\\n")
  vow=['A','E','I','O','U']
  for i in vow: print(f"{i} --> {t.count(i)}")
print("1. Find Alphabetic Position.\\n2. Print Astrick Sign On Character Position.\\n3. Print Sum Of Each Character Alphabetic Position.\\n4. Count All Vowels available in String.")
c=input("Choose -- ")
if c=='1': findCharacterPosition()
elif c=='2': printAstrickOnCharacterPosition()
elif c=='3': sumOfCharacterPosition()
elif c=='4': countVowels()`
},
{
title:"Employee File Handling",
code:`import os
FILENAME="Student.xls"
def insertModule():
  print("Insert Module Called .. \\n")
  sid=input("Student ID -- ")
  sname=input("Student Name -- ")
  sclas=input("Student Class -- ")
  scity=input("Student City -- ")
  semail=input("Student Email -- ")
  with open(FILENAME,"a+",encoding="utf-8") as fp:
    fp.write(sid+"\\t"+sname+"\\t"+sclas+"\\t"+scity+"\\t"+semail+"\\n")
  print("Data Insert Successfully")
def readModule():
  print("Reading Module Called .. \\n")
  if not os.path.exists(FILENAME):
    print("\\nNo File Exists\\n"); return
  with open(FILENAME,"r",encoding="utf-8") as fp:
    print("-"*100)
    print(f"{'Student ID':^10} {'Student Name':<25} {'Class':^15} {'City':^20} {'Email':^20}")
    print("-"*100)
    for line in fp:
      i=line.rstrip("\\n").split("\\t")
      if len(i)==5:
        print(f"{i[0]:^10} {i[1]:<25} {i[2]:^15} {i[3]:^20} {i[4]:<20}\\n"+"-"*100)
def searchModule():
  print("Search Module Called .. \\n")
  if not os.path.exists(FILENAME):
    print("\\nNo File Exists\\n"); return
  data=input("Enter Student for search -- ")
  found=False
  with open(FILENAME,"r",encoding="utf-8") as fp:
    print("-"*100)
    print(f"{'Student ID':^10} {'Student Name':<25} {'Class':^15} {'City':^20} {'Email':^20}")
    print("-"*100)
    for line in fp:
      i=line.rstrip("\\n").split("\\t")
      if len(i)==5 and i[0]==data:
        print(f"{i[0]:^10} {i[1]:<25} {i[2]:^15} {i[3]:^20} {i[4]:<20}")
        print("-"*100); found=True
        print("Data Find Successfully")
  if not found: print("\\nNo Data Found")
print("CURD Operation Using File Handling")
print("1. Insert Operation\\n2. Show Operation\\n3. Search Operation")
c=input("Choose -- ")
if c=='1': insertModule()
elif c=='2': readModule()
elif c=='3': searchModule()`
},
{
title:"State, City and Pincode",
code:`import os
FileName="SCP.xls"
def addData():
   print("Add Record Module \\n")
   st=input("Enter State Name -- ")
   ct=input("Enter City Name -- ")
   pc=input("Enter PINCODE Name -- ")
   with open(FileName,"a+",encoding="utf-8") as fp:
     fp.write(st+"\\t"+ct+"\\t"+pc+"\\n")
   print("Data inserted successfully..")
def showData():
  print("Show Records \\n")
  if not os.path.exists(FileName):
    print("No File Exists"); return
  with open(FileName,"r",encoding="utf-8") as fp:
    print(f"{'State':<30}{'City':<30}{'Pincode':<15}")
    print("-"*70)
    for line in fp:
      i=line.rstrip("\\n").split("\\t")
      if len(i)==3: print(f"{i[0]:<30}{i[1]:<30}{i[2]:<15}")
def showDistinctState():
  print("Show Distinct State Names \\n")
  if not os.path.exists(FileName):
    print("No File Exists"); return
  t=[]
  with open(FileName,"r",encoding="utf-8") as fp:
    for line in fp:
      i=line.rstrip("\\n").split("\\t")
      if len(i)==3 and i[0] not in t: t.append(i[0])
  print("State\\n"+"-"*15)
  for i in t: print(i)
def searchDataByPinCode():
  print("Search data by pincode \\n")
  pc=input("Input Pincode for Search Record --")
  found=False
  if os.path.exists(FileName):
    with open(FileName,"r",encoding="utf-8") as fp:
      print(f"{'State':<30}{'City':<30}{'Pincode':<15}")
      print("-"*45)
      for line in fp:
        i=line.rstrip("\\n").split("\\t")
        if len(i)==3 and i[2]==pc:
          print(f"{i[0]:<30}{i[1]:<30}{i[2]:<15}")
          found=True; break
  if not found: print("\\nNo Result Found...\\n")
def searchDataByCity():
  print("Search Data by City \\n")
  city=input("Input city for seacrh record -- ")
  found=False
  if os.path.exists(FileName):
    with open(FileName,"r",encoding="utf-8") as fp:
      print(f"{'State':<30}{'City':<30}{'Pincode':<15}")
      print("-"*45)
      for line in fp:
        i=line.rstrip("\\n").split("\\t")
        if len(i)==3 and i[1]==city:
          print(f"{i[0]:<30}{i[1]:<30}{i[2]:<15}")
          found=True; break
  if not found: print("\\nNo Record Found...\\n")
print("state, city and pincode module")
print("1. Add State City and Pincode Data\\n2. Show State City and Pincode Data\\n3. Show Distinct state name\\n4. data search by Pincode\\n5. data search by city")
c=input("Choose any of them -- ")
if c=='1': addData()
elif c=='2': showData()
elif c=='3': showDistinctState()
elif c=='4': searchDataByPinCode()
elif c=='5': searchDataByCity()`
},
{
title:"Swastik Pattern",
code:`N = 7
print("\\n\\n\\nSwastik Pattern\\n\\n")
for i in range(1, N+N):
    for j in range(1, N+N):
        print("X" if (
            i == N or
            j == N or
            (i == 1 and j >= N) or
            (i == N+N-1 and j <= N) or
            (j == 1 and i <= N) or
            (j == N+N-1 and i >= N) or
            (
                (i == (N//2)+1 or i == (N//2)+N) and
                (j == (N//2)+1 or j == (N//2)+N)
            )
        ) else " ", end=" ")
    print("")`
},
{
title:"Butterfly Pattern",
code:`print("Butterfly Pattern\\n")
N = int(input("Enter a Limit for Print Butterfly --"))
for i in range(1, N+N):
    for j in range(1, N+N):
        if (i <= N and (j <= i or j >= (N+N-i))) or (i > N and (j <= (N-(i-N)) or j >= (N+(i-N)))):
            print("X ", end="")
        else:
            print("  ", end="")
    print()`
},
{
title:"Random Password Generator",
code:`import random
def generateRandomPassword(length):
  CA="ABCDEFGHIJKLMNOPQRSTUVWXYZ"
  SA="abcdefghijklmnopqrstuvwxyz"
  DG="0123456789"
  SS="@#$%&!*_"
  character=CA+SA+DG+SS
  password="".join(random.choice(character) for i in range(length))
  return password
length=int(input("Enter a limit for Password -- "))
print(f"Random Password is -- {generateRandomPassword(length)}")`
},
{
title:"Binary and Hexadecimal Converter",
code:`def binaryNumber():
  print("Binary Number Converter\\n")
  T=N=int(input("Enter a Decimal Number --"))
  S=""
  while N>0:
    S=str(N%2)+S
    N=N//2
  print(f"Binary of {T} is -- {S}\\n")
def HexaDecimalNumber():
  print("HexaDecimal Number Converter\\n")
  T=N=int(input("Enter a Decimal Number --"))
  S=""
  while N>0:
    X=N%16
    Y=str(X) if X<=9 else str(chr(55+X))
    S=Y+S
    N=N//16
  print(f"HexaDecimal of {T} is -- {S}\\n")
print("Binary and HexaDecimal Number Converter\\n")
print("1. Binary Number Converter\\n2. HexaDecimal Number Converter\\n3. Exit")
c=input("Enter choice -- ")
if c=='1': binaryNumber()
elif c=='2': HexaDecimalNumber()`
}
];

const orbit = document.getElementById("orbitButtons");
const codeView = document.getElementById("codeView");
const title = document.getElementById("programTitle");
const number = document.getElementById("practicalNo");
const runBtn = document.getElementById("runBtn");
const copyBtn = document.getElementById("copyBtn");
const clearBtn = document.getElementById("clearBtn");
const output = document.getElementById("output");

let selected = -1;
let pyodide = null;
let pyodidePromise = null;

PROGRAMS.forEach((program, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "practical-button";
  button.textContent = String(index + 1).padStart(2, "0");

  const angle = (index / PROGRAMS.length) * Math.PI * 2 - Math.PI / 2;
  const radius = 177;

  button.style.left = `calc(50% + ${Math.cos(angle) * radius}px)`;
  button.style.top = `calc(50% + ${Math.sin(angle) * radius}px)`;

  button.setAttribute("aria-label", `Practical ${index + 1}: ${program.title}`);

  button.addEventListener("click", () => {
    selected = index;

    document.querySelectorAll(".practical-button").forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");
    number.textContent = `PRACTICAL ${String(index + 1).padStart(2, "0")}`;
    title.textContent = program.title;
    codeView.textContent = program.code;

    runBtn.disabled = false;
    copyBtn.disabled = false;
    output.textContent = "Program selected. Press RUN to start it.";

    document.getElementById("workspace").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });

  orbit.appendChild(button);
});

async function getPython() {
  if (pyodide) return pyodide;

  if (!pyodidePromise) {
    pyodidePromise = loadPyodide();
  }

  pyodide = await pyodidePromise;
  return pyodide;
}

runBtn.addEventListener("click", async () => {
  if (selected < 0) return;

  runBtn.disabled = true;
  output.textContent = "Starting Python...";

  try {
    const py = await getPython();

    py.globals.set("__ask_from_browser", message => {
      const answer = window.prompt(String(message || "Enter value:"));
      return answer === null ? "" : answer;
    });

    await py.runPythonAsync(`
import builtins, io, contextlib, os

__terminal_output = io.StringIO()

def __terminal_input(prompt=""):
    print(prompt, end="")
    answer = __ask_from_browser(prompt)
    print(answer)
    return answer

builtins.input = __terminal_input
os.system = lambda command: 0
`);

    const source = PROGRAMS[selected].code;

    const wrapped =
      "with contextlib.redirect_stdout(__terminal_output):\n" +
      source.split("\n").map(line => "    " + line).join("\n") +
      "\nprint(__terminal_output.getvalue(), end='')";

    await py.runPythonAsync(wrapped);

    output.textContent = py.runPython("__terminal_output.getvalue()");

  } catch (error) {
    output.textContent = String(error).replace(/^PythonError:\s*/, "");
  } finally {
    runBtn.disabled = false;
  }
});

copyBtn.addEventListener("click", async () => {
  if (selected < 0) return;

  try {
    await navigator.clipboard.writeText(PROGRAMS[selected].code);
    copyBtn.textContent = "COPIED";

    setTimeout(() => {
      copyBtn.textContent = "COPY";
    }, 1200);

  } catch (error) {
    output.textContent =
      "Clipboard permission is not available. You can select the code and copy it manually.";
  }
});

clearBtn.addEventListener("click", () => {
  output.textContent = "Output cleared.";
});



