// --- Loops (for...of, iteration) ---

/*
  TASK 1: for...of
  Let's walk through a list! The 'for...of' loop is like saying "for every item in this group, do this."
  Try printing out each color from the list below.
*/

function task1() {
  const colors = ["Red", "Green", "Blue", "Yellow"];
  console.log("Task 1: Colors list:");
  for (const color of colors) {
    console.log("- " + color);
  }
}

/*
  TASK 2: Array iteration (forEach)
  Another way to talk to lists is using '.forEach()'. It's like telling the list, "Hey, for each of your items, run this function!"
*/

function task2() {
  const names = ["alice", "bob", "charlie"];
  console.log("Task 2: Uppercase names:");
  names.forEach(name => console.log(name.toUpperCase()));
}

/*
  TASK 3: for...in vs for...of
  This one is a bit tricky! 'for...in' is used to peek inside objects (like a person's details), while 'for...of' is for simple lists.
  Let's use 'for...in' to see all the property names (keys) in this 'person' object.
*/

function task3() {
  const person = {
    name: "Alice",
    age: 30,
    job: "Developer"
  };

  console.log("Task 3: Person object keys:");
  for (const key in person) {
    console.log(key + ": " + person[key]);
  }
}

// Run tasks
console.log("\n--- Loops Exercises ---");
task1();
task2();
task3();
