# PF 102: Event-Driven Programming
## Week 1: Introduction to Event-Driven Programming

---

## **Lecture: Introduction to Event-Driven Programming**

### **1. Definition and Concept**
- **Event-Driven Programming (EDP)** is a programming paradigm in which the flow of the program is determined by events such as user actions (mouse clicks, key presses), sensor outputs, or messages from other programs.
- In EDP, the program **reacts to events** rather than following a pre-defined sequence of instructions.
- Core idea: **"Responding to events as they occur."**

### **2. Key Characteristics**
- **Event sources:** Objects or components that generate events (e.g., buttons, timers, files).
- **Event listeners/handlers:** Functions or methods that respond to events.
- **Asynchronous behavior:** The program does not run in a strict sequential order; it waits for events to trigger actions.
- **Decoupling:** Event producers and consumers are loosely coupled, making programs more flexible and modular.

### **3. Comparison with Other Paradigms**
| Feature      | Procedural          | Object-Oriented                 | Event-Driven                      |
| ------------ | ------------------- | ------------------------------- | --------------------------------- |
| Flow Control | Linear / sequential | Methods encapsulated in objects | Driven by events                  |
| Interaction  | Function calls      | Object interactions             | Event triggers                    |
| Example      | C programs          | Java classes                    | GUI applications, JavaScript apps |

- **Procedural Programming:** Executes step by step, from top to bottom.
- **Object-Oriented Programming:** Organizes code into objects and methods; can include events but not primarily event-driven.
- **Event-Driven Programming:** Focuses on responding to external or internal events; flow depends on what happens during runtime.

### **4. Real-World Examples**
- Graphical User Interfaces (GUI) like Windows, Android apps, web pages.
- Online forms: Click a button → validate input → show confirmation.
- Games: Player moves → triggers animation or sound.
- IoT devices: Sensor detects motion → triggers alarm.

---

