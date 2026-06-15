//! JSX Expression Explanation
// JSX expressions are JavaScript code embedded within JSX markup using curly braces {}. They allow you to dynamically insert JavaScript values and logic directly into your JSX markup.
// Basic Syntax
const name = "React";
const element = <h1>Hello, {name}!</h1>;  // Expression inside {}

// Common Uses
// 1. Variables & Strings
const username = "Alice";
<p>{username}</p>  // Renders: <p>Alice</p>
// 2. Arithmetic Operations
const price = 100;
<p>Total: ${price * 2}</p>  // Renders: Total: $200
// 3. Function Calls
const getGreeting = (name) => `Hello, ${name}!`;
<h1>{getGreeting("Bob")}</h1>
// 4. Ternary Operators (Conditional)
const age = 20;
<p>{age >= 18 ? "Adult" : "Minor"}</p>
// 5. Template Literals
const firstName = "John";
const lastName = "Doe";
<p>{`Full name: ${firstName} ${lastName}`}</p>
// 6. Arrays (automatically rendered)
const items = ["Apple", "Banana", "Cherry"];
<ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
// Key Rules
// ✅ Use any JavaScript expression inside {}
// ❌ Cannot use if/else statements directly (use ternary instead)
// ❌ Cannot use for loops (use .map() instead)
// ❌ Objects cannot be rendered directly—use their properties