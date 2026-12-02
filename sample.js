// (f) Declare variables for student name and marks in three subjects (out of 100)
const studentName = "Garv Krishna Dwivedi";
const mathMarks = 85;
const scienceMarks = 78;
const englishMarks = 82;

// (g) Use arithmetic operators to calculate total marks and percentage
const totalMarks = mathMarks + scienceMarks + englishMarks; // Out of 300
const percentage = (totalMarks / 300) * 100;

console.log("Student Name:", studentName);
console.log("Marks:", mathMarks, scienceMarks, englishMarks);
console.log("Total Marks:", totalMarks, "/ 300");
console.log("Percentage:", percentage.toFixed(2) + "%");

// (h) Use if / else if / else to determine the grade
let grade;
if (percentage >= 75) {
  grade = "A";
} else if (percentage >= 60) {
  grade = "B";
} else if (percentage >= 40) {
  grade = "C";
} else {
  grade = "Fail";
}

console.log("Grade:", grade);

// (i) Check scholarship eligibility (percentage > 80 AND every subject > 60)
if (percentage > 80 && mathMarks > 60 && scienceMarks > 60 && englishMarks > 60) {
  console.log("Eligible for scholarship");
} else {
  console.log("Not eligible for scholarship");
}

// (j) Use a for loop to print even numbers from 1 to 20 and their sum
let evenSum = 0;
console.log("Even numbers from 1 to 20:");

for (let i = 1; i <= 20; i++) {
  if (i % 2 === 0) {
    console.log(i);
    evenSum += i; // Same as: evenSum = evenSum + i
  }
}

console.log("Sum of even numbers from 1 to 20:", evenSum);

// Optional: show a quick summary popup using alert()
alert(
  "Student: " + studentName + "\n" +
  "Total: " + totalMarks + "/300\n" +
  "Percentage: " + percentage.toFixed(2) + "%\n" +
  "Grade: " + grade
);