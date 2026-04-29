# Part 2

## Questions 1-4 (var)

1. Prints `3`. `var i` is function-scoped so it's still accessible after the loop. It holds `3` since that's the value that made the condition fail.

2. Prints `150`. `var discountedPrice` is function-scoped, so it's accessible outside the loop and holds the last value assigned: `300 * 0.5 = 150`.

3. Prints `150`. `finalPrice` is declared with `var` at the top of the function so it's accessible throughout and holds the last value from the loop.

4. Returns `[50, 100, 150]`. Each price gets multiplied by `(1 - 0.5)`, rounded, and pushed into `discounted`.

## Questions 5-8 (let)

5. Throws a `ReferenceError`. `let i` is block-scoped to the for loop so it doesn't exist outside it.

6. Throws a `ReferenceError`. `let discountedPrice` is scoped to the inner loop block and can't be accessed outside.

7. Prints `150`. `finalPrice` is declared with `let` at the function level so it's accessible throughout the function and holds the last value from the loop.

8. Returns `[50, 100, 150]`. Works the same as the `var` version — all variables are properly scoped and the loop runs fine.

## Questions 9-11 (const)

9. Throws a `ReferenceError`. `let i` in the loop is block-scoped and doesn't exist outside the loop.

10. Prints `3`. `length` is declared with `const` at the function level and holds `prices.length`, which is `3`.

11. Returns `[50, 100, 150]`. Even though `discounted` is `const`, you can still call `.push()` on it — `const` only prevents reassigning the variable itself, not mutating the array.

---

## Question 12

A. `student.name`

B. `student['Grad Year']`

C. `student.greeting()`

D. `student['Favorite Teacher'].name`

E. `student.courseLoad[0]`

---

## Question 13

A. `'3' + 2` → `'32'` — `+` with a string does concatenation, so `2` becomes `'2'`

B. `'3' - 2` → `1` — `-` has no string behavior so `'3'` gets coerced to a number

C. `3 + null` → `3` — `null` coerces to `0`

D. `'3' + null` → `'3null'` — `null` becomes the string `'null'` and gets concatenated

E. `true + 3` → `4` — `true` coerces to `1`

F. `false + null` → `0` — both coerce to `0`

G. `'3' + undefined` → `'3undefined'` — `undefined` becomes the string `'undefined'`

H. `'3' - undefined` → `NaN` — `undefined` coerces to `NaN` and any math with `NaN` gives `NaN`

---

## Question 14

A. `'2' > 1` → `true` — `'2'` coerces to `2`, and `2 > 1`

B. `'2' < '12'` → `false` — both are strings so it's a lexicographic comparison; `'2'` > `'1'`

C. `2 == '2'` → `true` — loose equality coerces `'2'` to `2`

D. `2 === '2'` → `false` — strict equality, different types so no coercion

E. `true == 2` → `false` — `true` coerces to `1`, and `1 != 2`

F. `true === Boolean(2)` → `true` — `Boolean(2)` is `true`, same value and type

---

## Question 15

`==` does type coercion before comparing, so two values of different types can still be equal. `===` checks both value and type with no coercion, so if the types differ it's automatically `false`. You should almost always use `===` to avoid unexpected bugs from coercion.

---

## Question 17

Returns `[2, 4, 6]`. `modifyArray` loops through `[1, 2, 3]` and calls `doSomething` on each element, which just multiplies by 2. The results get pushed into `newArr` and returned.

---

## Question 19

Output:
```
1
4
3
2
```

`1` and `4` print immediately since they're synchronous. Even though the second `setTimeout` has a delay of `0ms`, it's still async — it gets queued and runs after the call stack clears, so `3` prints next. Then `2` prints after 1000ms.