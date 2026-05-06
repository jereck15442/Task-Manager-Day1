# PF 102: Event-Driven Programming

## Week 3: Asynchronous Events, Callbacks, and Application State

---

## Lecture: Asynchronous Programming and State Management

---

## 1. Synchronous vs Asynchronous Execution

### Synchronous Execution

- Code runs **line by line**, in order.
    
- Each task must finish before the next one starts.
    
- Long tasks block the program.
    

**Example (Conceptual):**

```
print("Start")
wait 3 seconds
print("End")
```

**Output:**

```
Start
(3 second delay)
End
```

---

### Asynchronous Execution

- Long-running tasks execute in the background.
    
- The program continues running without waiting.
    
- Common in:
    
    - Network requests
        
    - Timers
        
    - File operations
        
    - User input
        

**Why it matters:**  
Event-driven systems rely on asynchronous behavior to stay responsive.

---

## 2. Callbacks

### Definition

A **callback function** is a function passed as an argument to another function and executed later when an event occurs.

### Why Callbacks Are Important

- Used in event handlers
    
- Used in timers
    
- Used in network responses
    

### Example (JavaScript)

```javascript
function greet(name, callback) {
    console.log("Hello " + name);
    callback(name);
}

function afterGreeting(name) {
    console.log("Nice to meet you" + name + "!");
}

greet("Student", afterGreeting);
```

---

## 3. Asynchronous Example with Timer

```javascript
console.log("Start");

await setTimeout(() => {
    console.log("Timer finished!");
}, 2000);

console.log("End");
```

**Output:**

```
Start
End
(2 seconds later)
Timer finished!
```

The event loop does not block while waiting for the timer.

---

## 4. Application State

isOn = true    lightState = "on" 
plyerpos = {
 x: 50
 y: 50
}

### Definition

The **state** is the current data or condition of an application at a specific time.

In event-driven systems:

- Events change the state.
    
- The UI updates based on the state.
    

---

### Example: Counter Application

```javascript
let count = 0;
const button = document.getElementById("btn");
const resetBtn= ......
const display = document.getElementById("display");

function handleReset() {
  count = 0
  display.innerText = count;
}

function handleClick() {
    count++;
    display.innerText = count;
}

button.addEventListener("click", handleClick);
resetBtn.......
```

Process:

1. Event occurs
    
2. Event handler executes
    
3. State updates
    
4. UI reflects the new state
    

---

## 5. Preventing Default Behavior

Some events have default actions:

- Form submission refreshes the page
    
- Clicking a link navigates to another page
    

To prevent this behavior:

```javascript

function handleSubmit(event) {
    event.preventDefault();
}

form.addEventListener("submit", handleSubmit);
```

---

## 6. Event Propagation

When an event occurs, it can propagate to parent elements.

### Phases of Propagation

1. Capturing phase
    
2. Bubbling phase
    

### Example

```javascript

const div = document.getElementById("container");
const button = document.getElementById("btn");

div.addEventListener("click", () => {
    console.log("Div clicked");
});

button.addEventListener("click", () => {
    console.log("Button clicked");
});
```

If the button is clicked, the output will be:

```
Button clicked
Div clicked
```

This happens because of event bubbling.

---

# Key Concepts to Remember

- Event Loop
    
- Event Queue (FIFO)
    
- Synchronous vs Asynchronous execution
    
- Callback functions
    
- Application state
    
- Event propagation
    
- preventDefault()
    

---

# Preparation for Midterm

Students should be able to:

- Explain how the event loop works.
    
- Identify synchronous and asynchronous code.
    
- Create and use callback functions.
    
- Update application state using events.
    
- Prevent default browser behavior.
    
- Demonstrate basic understanding of event bubbling.