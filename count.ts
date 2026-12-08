function count<T>(
  arr: T[],
  predicate: (item: T) => boolean
): number {

  let total = 0;

  for (const item of arr) {
    if (predicate(item)) {
      total++;
    }
  }

  return total;
}

// Student type
type Student = {
  name: string;
  grade: number;
};

// Students array
const students: Student[] = [
  { name: "Ahmad", grade: 85 },
  { name: "Maryam", grade: 45 },
  { name: "Fatima", grade: 70 },
  { name: "Ali", grade: 55 },
  { name: "Sara", grade: 90 }
];

// Count passing students
const passingStudents = count(
  students,
  (student) => student.grade >= 60
);

console.log("Passing Students:", passingStudents);

// Cities array
const cities: string[] = [
  "Kabul",
  "Herat",
  "Kandahar",
  "Bamyan",
  "Kunduz"
];

// Count cities starting with K
const kCities = count(
  cities,
  (city) => city.startsWith("K")
);

console.log("Cities starting with K:", kCities);

// Numbers array
const numbers: number[] = [
  20,
  65,
  80,
  35,
  90,
  10
];

// Count numbers greater than 50
const largeNumbers = count(
  numbers,
  (number) => number > 50
);

console.log("Numbers greater than 50:", largeNumbers);
