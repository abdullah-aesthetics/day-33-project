// Part 2 practice: TypeScript basics.
// Open the browser Console (F12) to see the output of this file.

// ----- 1. Primitive types -----
let courseName: string = "Frontend Development";
let semester: number = 7;
let isEnrolled: boolean = true;

// ----- 2. Type inference: no annotation, TypeScript works out the type itself -----
let favouriteTool = "Vite"; // inferred as string

// ----- 3. Arrays -----
const scores: number[] = [78, 91, 85];
const topics: string[] = ["Vite", "npm", "TypeScript"];

// ----- 4. Interface, typed object and an optional property -----
interface Student {
  name: string;
  semester: number;
  isActive: boolean;
  email?: string; // optional
}

const student: Student = {
  name: "Sara",
  semester: 7,
  isActive: true
};

// ----- 5. Type aliases and union types -----
type Grade = "A" | "B" | "C" | "F";
type StudentId = number | string;

let myGrade: Grade = "A";
let studentId: StudentId = 1042;
studentId = "CS-1042"; // allowed: a string is part of the union

// ----- 6. Function parameter and return types -----
function calculateAverage(numbers: number[]): number {
  const total = numbers.reduce((sum, value) => sum + value, 0);
  return total / numbers.length;
}

function describeStudent(person: Student): string {
  const emailText = person.email ? `, ${person.email}` : "";
  return `${person.name} (semester ${person.semester})${emailText}`;
}

console.log("Course:", courseName, "| Semester:", semester, "| Enrolled:", isEnrolled);
console.log("Inferred type example:", favouriteTool, "| Topics:", topics.join(", "));
console.log("Average score:", calculateAverage(scores));
console.log(describeStudent(student), "| Grade:", myGrade, "| ID:", studentId);

// ----- 7. What happens with a wrong value? -----
// Remove the // from one line at a time. VS Code underlines it in red,
// and `npm run build` stops with the error written next to it.

// semester = "seven";
//   error TS2322: Type 'string' is not assignable to type 'number'.

// calculateAverage("90, 80");
//   error TS2345: Argument of type 'string' is not assignable to parameter of type 'number[]'.

// const incomplete: Student = { name: "Omar", semester: 3 };
//   error TS2741: Property 'isActive' is missing in type '{ name: string; semester: number; }'
//   but required in type 'Student'.

// myGrade = "D";
//   error TS2322: Type '"D"' is not assignable to type 'Grade'.
