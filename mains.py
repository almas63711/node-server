import json

try:
    with open("user.json", "r") as file:
        data = json.load(file)

    print("Name:", data["name"])
    print("Age:", data["age"])

    print("Skills:")
    for skill in data["skills"]:
        print("-", skill)

except FileNotFoundError:
    print("user.json file not found")
except json.JSONDecodeError:
    print("user.json is empty or invalid")
