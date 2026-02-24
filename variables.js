// --- Variables (let, const, scoping) ---

/*
  TASK 1: let vs var
  Hey there! Let's look at how 'var' and 'let' handle their "neighborhood" (scope) differently.
  Try changing the 'var' below to 'let' and see if the variable still "lives" outside the block.
*/

function task1() {
  if (true) {
    var x = "I am var"; // Go ahead and change this to 'let'!
  }
  try {
    console.log("Task 1 output:", x);
  } catch (e) {
    console.log("Task 1 Error: x is not defined (This is expected if you used let!)");
  }
}

/*
  TASK 2: const
  'const' variables cannot be reassigned.
  Fix the error in the code below without removing the 'const' keyword.
*/

function task2() {
  const name = "Alice";
  // name = "Bob"; // This will cause an error! Comment this out or find another way.

  console.log("Task 2 output: Hello,", name);
}

/*
  TASK 3: Block Scoping
  Variables declared with 'let' and 'const' are block-scoped.
*/

function task3() {
  let score = 10;
  if (true) {
    let score = 20; // This is a different variable in this block
    console.log("Task 3 inside block:", score);
  }
  console.log("Task 3 outside block:", score);
}

// Run tasks
console.log("--- Variables Exercises ---");
task1();
task2();
task3();
