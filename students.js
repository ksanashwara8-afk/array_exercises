const students = [
    { name: "Anu", marks: 80 },
    { name: "Rahul", marks: 65 },
    { name: "Meera", marks: 91 },
    { name: "Vikram", marks: 72 },
];

const result = students
    .filter((student) => student.marks > 70)
    .map((student) => student.name);

console.log(result);
