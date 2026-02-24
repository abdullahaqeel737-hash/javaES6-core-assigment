// --- Strings (Template Literals, Modern Methods) ---

/*
  TASK 1: Template Literals
  Instead of using messy ' + ' signs to join words, we can use backticks `` and ${}.
  Try creating a nice introduction sentence using the 'name' and 'age' variables below!
*/

function task1() {
  const name = "John";
  const age = 25;

  // const introduction = ""; // TODO: Fix this
  const introduction = `My name is ${name} and I am ${age} years old.`;

  console.log("Task 1 output:", introduction);
}

/*
  TASK 2: String Methods (includes)
  Sometimes you just want to know if a word is hiding inside a sentence. 
  Let's use '.includes()' to check if "JavaScript" is in the sentence below.
*/

function task2() {
  const sentence = "Learning ES6 is fun and JavaScript is powerful!";
  const hasJS = sentence.includes("JavaScript");

  console.log("Task 2: Does it contain 'JavaScript'?", hasJS);
}

/*
  TASK 3: String Methods (startsWith / endsWith)
  We can also check the very beginning or the very end of a string easily.
  Let's see if this filename starts correctly and ends with '.js'.
*/

function task3() {
  const filename = "Assignment_Strings.js";
  const startCorrect = filename.startsWith("Assignment");
  const endCorrect = filename.endsWith(".js");

  console.log("Task 3: Starts with 'Assignment'?", startCorrect);
  console.log("Task 3: Ends with '.js'?", endCorrect);
}

// Run tasks
console.log("\n--- Strings Exercises ---");
task1();
task2();
task3();
