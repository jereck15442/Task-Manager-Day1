# PF 102: Event-Driven Programming
## Week 2: The Event Loop and Event Handling

---

## **Lecture: The Event Loop and Event Handling**

### **1. The Event Loop**
- **Definition:** The event loop is the core of an event-driven application. It continuously waits for events to occur and then dispatches them to the appropriate event handlers.
- **How it works:**
    - The loop checks an **event queue** for new events.
    - If the queue is empty, the loop waits.
    - If the queue has events, the loop dequeues the oldest event and calls its associated handler.
    - This process repeats indefinitely.
- **Example (Conceptual):**
    ```
    while (true) {
        if (eventQueue.hasEvents()) {
            Event event = eventQueue.dequeue();
            dispatchEvent(event);
        } else {
            waitForEvents();
        }
    }
    ```

### **2. Event Queue**
- A data structure (typically a queue) that stores events as they are triggered.
- Events are processed in a **First-In, First-Out (FIFO)** manner.
- This ensures that events are handled in the order they occur, preventing race conditions.
- **Example (Conceptual):**
    A user clicks a button, then moves the mouse.
    1. `click` event is added to the queue. `eventQueue = [click]`
    2. `mouseMove` event is added to the queue. `eventQueue = [click, mouseMove]`
    3. The event loop processes the `click` event first.
    4. Then, the event loop processes the `mouseMove` event.

### **3. Types of Events**
- **User-generated events:**
    - Mouse events (click, double-click, mouse-over)
    - Keyboard events (key-press, key-up)
- **System-generated events:**
    - Timers (e.g., `setTimeout`, `setInterval` in JavaScript)
    - File I/O completion
    - Network responses
- **Custom events:**
    - Events defined by the programmer to signal specific occurrences within the application.
- **Example (JavaScript):**
    ```javascript
    // User-generated event
    button.addEventListener('join', () => {
        console.log('Button clicked!');
    });

    // System-generated event
    setTimeout(() => {
        console.log('Timer expired!');
    }, 1000);

    // Custom event
    const myEvent = new CustomEvent('join', { detail: { message: 'Hello!' } });
    document.dispatchEvent(myEvent);
    ```

### **4. Event Handlers**
- **Definition:** A function or method that is executed in response to an event.
- **Binding:** The process of associating an event handler with a specific event on a specific object (e.g., `button.onClick = handleClick`).
- **Event object:** Event handlers often receive an **event object** as an argument, which contains detailed information about the event (e.g., mouse coordinates, the key that was pressed).
- **Example (JavaScript):**
    ```javascript
    const button = document.getElementById('myButton');

    // Event handler function
    function handleClick(event) {
        console.log('Button clicked!');
        console.log('Event details:', event); // The event object
    }

    // Binding the event handler
    button.addEventListener('click', handleClick);
    ```
---