// student_management_system.js

// Array of student objects
const students = [
    {
        id: 1,
        name: "John",
        age: 20,
        department: "Computer Science",
        scores: [70, 85, 90]
    },
    {
        id: 2,
        name: "Mary",
        age: 22,
        department: "Mathematics",
        scores: [45, 50, 40]
    },
    {
        id: 3,
        name: "David",
        age: 21,
        department: "Physics",
        scores: [88, 92, 84]
    },
    {
        id: 4,
        name: "Sarah",
        age: 19,
        department: "Biology",
        scores: [60, 75, 70]
    },
    {
        id: 5,
        name: "Michael",
        age: 23,
        department: "Engineering",
        scores: [95, 90, 98]
    }
];

console.log("===== ALL STUDENTS =====");

// 1. Display All Students
for (let student of students) {
    console.log(
        `ID: ${student.id}, Name: ${student.name}, Department: ${student.department}`
    );
}

console.log("\n===== AVERAGE SCORES =====");

// Variable to keep track of the best student
let bestStudent = null;
let highestAverage = 0;

// 2. Calculate Average Score
for (let student of students) {
    let total = 0;

    for (let score of student.scores) {
        total += score;
    }

    let average = total / student.scores.length;

    console.log(
        `${student.name} - Average Score: ${average.toFixed(2)}`
    );

    // 3. Determine Pass or Fail
    if (average >= 50) {
        console.log(`${student.name} - PASS`);
    } else {
        console.log(`${student.name} - FAIL`);
    }

    // 4. Find the Best Student
    if (average > highestAverage) {
        highestAverage = average;
        bestStudent = student;
    }
}

// Display Best Student
console.log("\n===== BEST STUDENT =====");
console.log(`Name: ${bestStudent.name}`);
console.log(`Average Score: ${highestAverage.toFixed(2)}`);