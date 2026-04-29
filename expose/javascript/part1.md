## var Declaration
 
1. Prints `3`. `var` is function-scoped so `i` survives outside the loop and holds the final value that failed the loop condition.
2. Prints the last computed discounted price from the loop. Since `var` is function-scoped, `discountedPrice` is still accessible after the loop ends.
3. You shouldn't use `var` because it's function-scoped instead of block-scoped, so it leaks out of loops and if-blocks into the surrounding function. This leads to unexpected bugs where variables are accessible in places they shouldn't be. `let` and `const` are block-scoped and way more predictable.
## let Declaration
 
4. Throws a `ReferenceError`. `let` is block-scoped so `i` only exists inside the for loop — once the loop ends, it's gone.
5. Throws a `ReferenceError`. Same reason — `discountedPrice` is declared with `let` inside the loop block so it can't be accessed outside it.
## const Declaration
 
6. Throws a `ReferenceError`. `const` is also block-scoped, so `i` doesn't exist outside the for loop.
7. Throws a `ReferenceError`. `discountedPrice` is `const` inside the loop block, so it's inaccessible outside it.