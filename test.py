try:
    x=int(input("Enter a number:"))
    print("Square of x is :",x*x)
except ValueError:
    print("Invalid input")
else:
    print("Executed succesfully")
    
          