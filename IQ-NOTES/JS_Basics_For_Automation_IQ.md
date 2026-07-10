# JavaScript Basics for Automation Testers

## Overview

As an automation tester, you don't need to be a full-stack JS developer. You need a focused subset of the language — enough to write reliable tests, handle async operations, and manipulate the DOM. This guide covers the essential topics.

---

## The 10 Essential Topics

| Topic | Why It Matters for Automation |
|---|---|
| **Variables (`let` `const` `var`)** | Declaring page elements, test data, flags |
| **Data Types** | Understanding what you get back from selectors and APIs |
| **Functions** | Writing reusable test steps and helpers |
| **DOM Manipulation** | Interacting with elements, reading text, checking attributes |
| **Promises & Async/Await** | Waiting for page loads, network calls, timeouts |
| **Array Methods** | Validating lists, dropdowns, tables |
| **String Methods** | Asserting text content, formatting, trimming |
| **Object Manipulation** | Working with API responses, configs, test data |
| **Error Handling** | Graceful failures, retry logic, screenshots on failure |
| **Selectors (CSS / XPath)** | Finding elements on the page |

---

## 1. Variables & Scoping

```javascript
// Prefer const by default, let when you need to reassign
const button = page.locator('#submit');   // stays the same
let retries = 3;                           // will be decremented

// Avoid var — it leaks out of blocks
```

- `const` — cannot be reassigned (but objects/arrays can be mutated)
- `let` — block-scoped, can be reassigned
- `var` — function-scoped, can cause bugs (avoid it)

## 2. Data Types

```javascript
const name = 'Login Test';       // string
const attempts = 5;              // number
const isVisible = true;          // boolean
const result = null;             // null (explicitly empty)
const element = undefined;       // undefined (not assigned yet)
const user = { role: 'admin' };  // object
const items = ['a', 'b'];        // array
```

- Use `typeof` to check types at runtime
- Arrays are objects — use `Array.isArray()` to check

## 3. Functions

```javascript
// Regular function
function login(username, password) { ... }

// Arrow function (shorter, no own `this`)
const login = (username, password) => { ... };

// One-liner arrow
const getUrl = () => page.url();
```

- Arrow functions are preferred in modern test frameworks
- Use regular functions for test blocks (`test('...', function() {})`)

## 4. DOM Manipulation (Playwright example)

```javascript
// Click a button
await page.click('#submit');

// Get text
const text = await page.textContent('.message');

// Check attribute
const cls = await page.getAttribute('.btn', 'class');

// Fill input
await page.fill('#email', 'test@example.com');
```

## 5. Promises & Async/Await

```javascript
// Without await — broken test
page.click('#submit');           // ❌ doesn't wait

// With await — correct
await page.click('#submit');     // ✅ waits for action

// Async test
test('login flow', async () => {
  await page.fill('#email', 'admin@site.com');
  await page.fill('#password', 'secret');
  await page.click('#login-btn');
  await expect(page.locator('.dashboard')).toBeVisible();
});
```

- Playwright is async by default — forget `await` and your test breaks
- `Promise.all` for parallel actions (e.g., waiting for multiple elements)

## 6. Array Methods

```javascript
const items = ['Apple', 'Banana', 'Cherry'];

items.includes('Banana');          // true — great for assertions
items.filter(i => i.startsWith('A')); // ['Apple']
items.map(i => i.toLowerCase());   // ['apple', 'banana', 'cherry']
items.find(i => i.length > 5);     // 'Banana'
items.forEach(i => console.log(i));// loop (avoid in tests — use for...of)
```

## 7. String Methods

```javascript
const msg = '  Login successful!  ';

msg.trim();                         // 'Login successful!'
msg.includes('successful');          // true
msg.startsWith('Login');            // false (has whitespace)
msg.trim().startsWith('Login');     // true
msg.split(' ');                     // ['', '', 'Login', 'successful!', '', '']
```

- `includes()` and `startsWith()` are your best friends for assertions
- Always `.trim()` before asserting on user-visible text

## 8. Object Manipulation

```javascript
const user = { name: 'Alice', role: 'admin' };

user.name;               // 'Alice' (dot notation)
user['role'];             // 'admin' (bracket notation)

// Destructuring — clean way to extract
const { name, role } = user;

// Spread — merge objects
const fullUser = { ...user, lastLogin: new Date() };
```

## 9. Error Handling

```javascript
try {
  await page.click('#nonexistent');
} catch (error) {
  await page.screenshot({ path: 'error.png' });
  throw error;  // re-throw to fail the test
}
```

- Use `try/catch` for expected failures (e.g., element might not exist)
- Always re-throw or fail explicitly — don't silently swallow errors
- Screenshot + re-throw is a common pattern

## 10. Selectors (CSS)

```javascript
// CSS selectors
page.locator('#login-btn');
page.locator('.nav-item.active');
page.locator('[data-testid="submit"]');
page.locator('button:has-text("Login")');

// Text selectors
page.getByText('Welcome back');
page.getByRole('button', { name: 'Submit' });
```

- Prefer `data-testid` or `data-test` attributes — they resist UI changes
- Avoid brittle selectors like `div > div > span:nth-child(3)`

---

## Key Takeaways

- **You only need ~20% of JavaScript** to be an effective automation tester — focus on the topics above
- **Async/await is non-negotiable** — Playwright, Cypress, and Puppeteer are all async
- **Always trim, always await** — two rules that prevent 90% of flaky test bugs
- **Learn by doing** — write a few tests, get comfortable with the patterns, then dig deeper as needed
- **`data-testid` attributes** are your best defense against brittle selectors
