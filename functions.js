// --- Functions (Arrow Functions, Defaults, Rest/Spread) ---

/*
  TASK 1: Arrow Functions
  Arrow functions are a shorter, cooler way to write functions.
  Can you turn a regular function into one that uses the '=>' arrow?
*/

// function add(a, b) {
//   return a + b;
// }

const add = (a, b) => a + b; // Completed for you as an example!

/*
  TASK 2: Default Parameters
  What if someone forgets to provide a piece of info? We can set a "backup" or default value.
  Make this 'greet' function say "Hello" if no other greeting is given.
*/

function greet(name, greeting = "Hello") {
  return `${greeting}, ${name}!`;
}

/*
  TASK 3: Rest Operator
  The three dots (...) can gather up any number of items into a single list.
  Let's use them to make a function that adds up every number you throw at it!
*/

function sumAll(...numbers) {
  return numbers.reduce((sum, num) => sum + num, 0);
}

/*
  TASK 4: Spread Operator
  You can also use the three dots (...) to "spread" items out of a list.
  Try using them to combine these two arrays into one big array!
*/

function task4() {
  const arr1 = [1, 2, 3];
  const arr2 = [4, 5, 6];
  const combined = [...arr1, ...arr2];

  console.log("Task 4 Combined array:", combined);
}

// Run tasks
console.log("\n--- Functions Exercises ---");
console.log("Task 1 (add 5 + 3):", add(5, 3));
console.log("Task 2 (greet Alice):", greet("Alice"));
console.log("Task 2 (greet Bob with Hi):", greet("Bob", "Hi"));
console.log("Task 3 (sumAll 1,2,3,4,5):", sumAll(1, 2, 3, 4, 5));
task4();
