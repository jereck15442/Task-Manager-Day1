# PF 102: Event-Driven Programming

## Week 4: DOM Manipulation and Dynamic UI Rendering

---

## Learning Objectives

At the end of this lecture, students should be able to:

- Explain what the DOM is
    
- Select and manipulate DOM elements
    
- Dynamically create and remove elements
    
- Update UI based on application state
    
- Use events to modify the DOM
    
- Build interactive components using event-driven principles
    

---

# 1. What is the DOM?

## Definition

The **Document Object Model (DOM)** is a programming interface that represents an HTML document as a tree structure.

- Each HTML element becomes a node
    
- JavaScript can access and manipulate these nodes
    

Example Structure:

Document  
└── html  
└── body  
└── h1

---

# 2. Selecting DOM Elements

Common Methods:

```javascript
document.getElementById("id")
document.querySelector(".class")
document.querySelectorAll("div")
```

Example:

```javascript
const title = document.getElementById("title");
title.innerText = "New Title";
```

---

# 3. Modifying DOM Content

## Change Text

```javascript
element.innerText = "Updated Text";
```

## Change HTML

```javascript
element.innerHTML = "<strong>Bold Text</strong>";
```

## Change Style

```javascript
element.style.color = "blue";
```

## Add / Remove Classes

```javascript
element.classList.add("active");
element.classList.remove("active");
element.classList.toggle("dark-mode");
```

---

# 4. Creating and Removing Elements

## Create Element

```javascript
const li = document.createElement("li");
li.innerText = "New Item";
```

## Append to Parent

```javascript
document.getElementById("list").appendChild(li);
```

## Remove Element

```javascript
li.remove();
```

---

# 5. Rendering UI Based on State

Example:

```javascript
let tasks = ["Study", "Clean"];

function render() {
    const list = document.getElementById("taskList");
    list.innerHTML = "Loading....";

    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerText = task;
        list.appendChild(li);
    });
}
```

Process:

1. Event happens
    
2. State changes
    
3. Call render()
    
4. DOM updates
    

---

# 6. Event Delegation

Attach one listener to a parent element instead of multiple child elements.

```javascript
document.getElementById("list").addEventListener("click", function(event) {
    if (event.target.tagName === "LI") {
        console.log("Item clicked:", event.target.innerText);
    }
});
```

Advantages:

- Better performance
    
- Handles dynamically added elements
    
- Cleaner code
    

---

# 7. Event-Driven UI Flow

User Action  
↓  
Event Listener  
↓  
Update State  
↓  
Re-render UI

---

# Key Concepts to Remember

- DOM is a tree structure
    
- JavaScript manipulates the DOM
    
- State should control UI
    
- Re-render after state updates
    
- Event delegation improves efficiency
    

---

# Preparation for Next Topic

Students should now be able to:

- Build dynamic components
    
- Add/remove elements programmatically
    
- Connect events to UI updates
    
- Understand the relationship between state and rendering