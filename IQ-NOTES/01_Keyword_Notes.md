# JavaScript Keywords — Complete Reference

## Overview

**Keywords** are reserved words in JavaScript that have special meaning to the language. They cannot be used as variable names, function names, or identifiers. Comparison operators are not reserved words, but they are critical syntax for writing conditions.

---

## 1. All JavaScript Reserved Keywords

### Declaration Keywords

| Keyword | Purpose | Example |
|---|---|---|
| `let` | Block-scoped variable (can reassign) | `let count = 0;` |
| `const` | Block-scoped variable (cannot reassign) | `const PI = 3.14;` |
| `var` | Function-scoped variable (legacy, avoid) | `var name = 'John';` |
| `function` | Declares a function | `function add(a, b) { return a + b; }` |
| `class` | Declares a class | `class User {}` |
| `import` | Imports modules | `import { test } from '@playwright/test';` |
| `export` | Exports modules | `export const URL = '...';` |

### Control Flow Keywords

| Keyword | Purpose |
|---|---|
| `if` / `else` | Conditional branching |
| `switch` / `case` / `default` | Multi-way branching |
| `for` | Loop (with counter) |
| `while` / `do` | Loop (with condition) |
| `break` | Exit a loop early |
| `continue` | Skip to next loop iteration |
| `return` | Exit a function and optionally return a value |

### Error Handling Keywords

| Keyword | Purpose |
|---|---|
| `try` | Attempt code that may throw |
| `catch` | Handle the error |
| `throw` | Manually throw an error |
| `finally` | Always runs after try/catch |

### Object/Type Keywords

| Keyword | Purpose |
|---|---|
| `new` | Creates an instance of a class/constructor |
| `this` | Refers to the current execution context |
| `typeof` | Returns the type of a value |
| `instanceof` | Checks if an object is an instance of a class |
| `delete` | Removes a property from an object |
| `in` | Checks if a property exists in an object |
| `void` | Evaluates an expression and returns `undefined` |

### Async Keywords

| Keyword | Purpose |
|---|---|
| `async` | Declares an async function |
| `await` | Waits for a Promise to resolve |
| `yield` | Pauses/resumes a generator function |

### Module Keywords

| Keyword | Purpose |
|---|---|
| `from` | Specifies module path in `import` |
| `as` | Renames imports (`import { x as y }`) |
| `default` | Default export/import |

### Other Reserved Keywords

| Keyword | Purpose |
|---|---|
| `debugger` | Invokes debugger breakpoint |
| `with` | Extends scope chain (avoid — deprecated in strict mode) |
| `super` | Calls parent class constructor/method |
| `static` | Defines static methods/properties on a class |
| `get` / `set` | Defines getter/setter for a property |
| `extends` | Inherits from a parent class |
| `enum` | Reserved (not yet used) |

### Reserved for Future (Cannot Use as Identifiers)

```
abstract  boolean  byte  char  double  final  float  goto
implements  int  interface  long  native  package  private
protected  public  short  synchronized  throws  transient  volatile
```

---

## 2. Comparison Columns — `var` vs `let` vs `const`

| Aspect | `var` | `let` | `const` |
|---|---|---|---|
| **Scope** | Function-scoped | Block-scoped `{}` | Block-scoped `{}` |
| **Reassignable** | ✅ Yes | ✅ Yes | ❌ No |
| **Hoisting** | Hoisted (initialized as `undefined`) | Hoisted (not initialized — TDZ) | Hoisted (not initialized — TDZ) |
| **Redeclaration** | ✅ Allowed | ❌ Not allowed | ❌ Not allowed |
| **Global Object** | Becomes `window` property | Does NOT become `window` property | Does NOT become `window` property |
| **Modern Use** | ❌ Avoid | ✅ Use when reassigning | ✅ Use by default |

**Example:**
```javascript
const button = page.locator('#submit');  // always the same element
let retries = 3;                          // changes as we decrement
var oldWay = 'avoid me';                  // don't use in modern code
```

---

## 3. Comparison Columns — Equality Operators

| Expression | Result | Why |
|---|---|---|
| `1 == '1'` | `true` | Loose equality — converts types |
| `1 === '1'` | `false` | Strict equality — no conversion |
| `1 != '1'` | `false` | Loose inequality — converts types |
| `1 !== '1'` | `true` | Strict inequality — no conversion |
| `null == undefined` | `true` | Loose — considers them equal |
| `null === undefined` | `false` | Strict — different types |
| `0 == false` | `true` | Loose — `0` is falsy |
| `0 === false` | `false` | Strict — number ≠ boolean |
| `'' == false` | `true` | Loose — empty string is falsy |
| `'' === false` | `false` | Strict — string ≠ boolean |
| `[] == false` | `true` | Loose — `[]` → `''` → `0` → false |
| `[] === false` | `false` | Strict — array ≠ boolean |

### ⚠️ Rule for Automation Tests
**Always use `===` and `!==`** unless you deliberately want type coercion. Loose equality leads to subtle bugs.

---

## 4. Comparison Columns — Relational Operators

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `>` | Greater than | `5 > 3` | `true` |
| `<` | Less than | `5 < 3` | `false` |
| `>=` | Greater than or equal | `5 >= 5` | `true` |
| `<=` | Less than or equal | `3 <= 5` | `true` |
| `===` | Strict equality | `'5' === 5` | `false` |
| `!==` | Strict inequality | `'5' !== 5` | `true` |
| `==` | Loose equality | `'5' == 5` | `true` |
| `!=` | Loose inequality | `'5' != 5` | `false` |

---

## 5. Comparison Columns — Logical Operators

| Operator | Name | Example | Result |
|---|---|---|---|
| `&&` | AND | `true && false` | `false` |
| `\|\|` | OR | `true \|\| false` | `true` |
| `!` | NOT | `!true` | `false` |
| `??` | Nullish coalescing | `null ?? 'default'` | `'default'` |
| `?.` | Optional chaining | `user?.name` | `undefined` if `user` is null/undefined |

---

## 6. Truthy vs Falsy (Comparison Foundation)

When JavaScript needs a boolean, it coerces values:

| Falsy Values | Truthy Values |
|---|---|
| `false` | `true` |
| `0` | Any non-zero number (`1`, `-1`, `3.14`) |
| `''` (empty string) | Any non-empty string (`'hello'`) |
| `null` | Any object (`{}`, `[]`) |
| `undefined` | Any function |
| `NaN` | Everything else |

**Important for testers:**
```javascript
const text = await page.textContent('.element');
if (text) { /* exists and is not empty */ }
if (text === '') { /* element exists but is empty */ }
```

---

## Quick Reference Card

```
🔹 DECLARATION:  const (default) → let (reassign) → var (avoid)
🔹 EQUALITY:     === / !== (use these)    == / != (avoid)
🔹 BRANCHING:    if/else   switch/case/default
🔹 LOOPS:        for   while   do...while
🔹 ASYNC:        async/await   try/catch/finally
🔹 MODULES:      import/export   from   as   default
🔹 OBJECTS:      typeof instanceof new this delete in
```

---

## Key Takeaways

- **`const`** is your default — prevents accidental reassignment
- **`===`** is your equality operator — never use `==` in test assertions
- **`async`/`await`** is mandatory for Playwright tests
- Reserved keywords cannot be used as variable names — `let class = 'math'` will throw an error
- Use the **truthy/falsy** table to avoid bugs in conditions like `if (value)`
