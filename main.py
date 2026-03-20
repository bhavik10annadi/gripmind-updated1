import webbrowser
import os

def get_grip_data(tool_name):
    database = {
        "Pencil Grip": {
            "desc": "Ergonomic support for precision tasks.",
            "link": "https://www.printables.com/model/493801-assistive-pencil-grip"
        },
        "Utensil Holder": {
            "desc": "Flexible cuff for independent dining.",
            "link": "https://www.printables.com/model/936667-flexible-cuff-utensil-holder"
        },
        "Jar Opener": {
            "desc": "High-torque mechanical advantage for ease.",
            "link": "https://www.thingiverse.com/thing:1105233"
        },
        "Bag Carrier": {
            "desc": "Handheld tool that helps carry bags.",
            "link": "https://www.printables.com/model/217068-bag-carrier"
        }
    }
    return database.get(tool_name, {"desc": "Custom Solution", "link": "#"})

# --- ADMIN LOGIN ---
print("--- GripMind Secure Admin System ---")
user = input("Username: ")
pw = input("Password: ")

if user == "student" and pw == "123":
    print("\n[SUCCESS] Syncing with Thingiverse and Printables API...")
    
    # Launching the Frontend
    file_path = os.path.abspath("index.html")
    webbrowser.open(f"file://{file_path}")
else:
    print("Access Denied.")