const students = new Map();

students.set(1, "Ousmane");
students.set(2, "Tidiane");
students.set(3, "Diakhaby");


console.log(students.get(2));

students.forEach((value, key) => {
    console.log(`ID: ${key} → Name: ${value}`);
});

console.log("Has key 1?", students.has(1));

students.delete(3);
console.log(students);
