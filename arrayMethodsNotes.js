/*
    =====================================
    JavaScript Array Methods - Practice
    =====================================

    An array is a collection used to store multiple values in one variable.
    Array methods perform operations on arrays and usually use the dot (.)
    operator.
*/


/* ==========================================================
   1. sort()
   Definition:
   sort() changes the original array and arranges its elements.
   By default, elements are converted to strings and sorted
   in ascending alphabetical order.
   ========================================================== */

let fruits = ["Apple", "Banana", "Mango", "Dragon Fruit"];

console.log("Sorted fruits:", fruits.sort());
// Output: ["Apple", "Banana", "Dragon Fruit", "Mango"]

let movies = ["Ramayan", "KGF", 4, "Avengers", 1];

console.log("Mixed array after sort():", movies.sort());
// Default sorting is not suitable for mixed values.

let nums = [100, 85, 78, 65];

console.log("Incorrect number sorting:", nums.sort());
// The default sort() compares values as strings, so numbers are not
// always arranged from smallest to largest.

console.log("Ascending number sorting:");
console.log(nums.sort((a, b) => a - b));
// (a - b) sorts numbers in ascending order.

console.log("Descending number sorting:");
console.log(nums.sort((a, b) => b - a));
// (b - a) sorts numbers in descending order.


/* ==========================================================
   2. includes()
   Definition:
   includes() checks whether a specific value exists in an array.
   It returns true if the value is found and false if it is not found.
   It performs a strict comparison.
   ========================================================== */

let color = ["Red", "Black", "White", 49];

console.log("Is 'Black' present?", color.includes("Black"));
// true

console.log("Is 49 present?", color.includes(49));
// true

console.log("Is 'Green' present?", color.includes("Green"));
// false


/* ==========================================================
   3. concat()
   Definition:
   concat() combines two or more arrays and returns a new array.
   It does not change the original arrays.
   ========================================================== */

let girlsStudents = ["Amisha", "Shravani", "Uditi"];
let boysStudents = ["Atharv", "Om", "Durga"];
let moreStudents = ["Ritik", "Sagar", "Prateek"];

console.log("First two arrays:");
console.log(girlsStudents.concat(boysStudents));

let students = girlsStudents.concat(boysStudents, moreStudents);
console.log("All students:", students);


/* ==========================================================
   4. filter()
   Definition:
   filter() creates a new array containing only the elements that
   satisfy a given condition. The condition must return true or false.

   Syntax:
   array.filter((element, index, array) => condition)
   ========================================================== */

let aNames = students.filter((student) => student.startsWith("A"));
console.log("Students whose names start with 'A':", aNames);

// Printing every element using filter().
// A filter callback can perform another action, but filter() is
// normally used to select elements rather than print them.
students.filter((student) => {
    console.log("Student:", student);
    return true;
});

let numbers = [10, 20, 89, 65];

let evenNumbers = numbers.filter((number) => number % 2 === 0);
console.log("Even numbers:", evenNumbers);

let oddNumbers = numbers.filter((number) => number % 2 !== 0);
console.log("Odd numbers:", oddNumbers);


/* ==========================================================
   5. map()
   Definition:
   map() creates a new array by transforming every element.
   The callback must use return to provide the new value.
   The original array is not changed.

   Syntax:
   array.map((element, index, array) => newValue)
   ========================================================== */

// Displaying the index and checking each element.
let evenCheck = numbers.map((number, index) => {
    console.log(`Index ${index}: ${number}`);
    return number % 2 === 0;
});

console.log("Even/odd check from map():", evenCheck);

let ages = [25, 26, 34, 28, 31];
console.log("Original ages:", ages);

let newAges = ages.map((age) => age + 5);
console.log("Ages after adding 5:", newAges);


/* ==========================================================
   6. Combining filter() and map()
   ========================================================== */

// Find ages greater than 25, then add 25 to each result.
let extraAge = ages.filter((age) => age > 25);
console.log("Ages greater than 25:", extraAge);

let newAges2 = extraAge.map((age) => age + 25);
console.log("Updated selected ages:", newAges2);


/* ==========================================================
   7. Using filter() with arrays of objects
   ========================================================== */

let employees = [
    {
        name: "Ritik",
        place: "Bhusaval",
        salary: 40000
    },
    {
        name: "Dipak",
        place: "Nasik",
        salary: 40000
    },
    {
        name: "Durga",
        place: "Itarsi",
        salary: 35000
    },
    {
        name: "Pragy",
        place: "Itarsi",
        salary: 350000
    }
];

console.log("Employee list:", employees);

let sameSalaryEmployees = employees.filter((employee) =>
    employee.salary === 40000
);
console.log("Employees earning 40000:", sameSalaryEmployees);

let itarsiEmployees = employees.filter((employee) =>
    employee.place === "Itarsi"
);
console.log("Employees working in Itarsi:", itarsiEmployees);


/* ==========================================================
   8. reduce()
   Definition:
   reduce() processes the array elements from left to right and
   returns one final value. It is commonly used to find a sum,
   difference, product, or combine array values.

   Syntax:
   array.reduce((accumulator, element, index, array) => result,
                initialValue)

   - accumulator stores the value from the previous calculation.
   - element is the current array element.
   - initialValue is optional. It is useful for avoiding an undefined
     accumulator when the array is empty.
   ========================================================== */

let reduceNumbers = [10, 20, 30, 40, 50];

let reductionWithoutInitialValue = reduceNumbers.reduce((accumulator, number) =>
    accumulator - number
);
console.log("Subtracting with reduce():", reductionWithoutInitialValue);
// Calculation: (((10 - 20) - 30) - 40) - 50 = -130

let sum = reduceNumbers.reduce((accumulator, number) =>
    accumulator + number,
0);
console.log("Sum using reduce():", sum);
// 150


/* ==========================================================
   9. reduceRight()
   Definition:
   reduceRight() works like reduce(), but processes the array
   from the last element toward the first element.
   ========================================================== */

let rightReduction = reduceNumbers.reduceRight((accumulator, number) =>
    accumulator - number
);
console.log("Subtracting with reduceRight():", rightReduction);
// Calculation: (((50 - 40) - 30) - 20) - 10 = -50


/* ==========================================================
   10. forEach()
   Definition:
   forEach() executes a provided callback once for each array element.
   It does not create a new array and does not use a return value.

   Syntax:
   array.forEach((element, index, array) => { ... })
   ========================================================== */

let iterationNumbers = [10, 23, 20, 33, 26, 34, 27, 11];

console.log("Even numbers using forEach():");
iterationNumbers.forEach((number) => {
    if (number % 2 === 0) {
        console.log(number);
    }
});

let names = ["Atharv", "Utkarsh", "Ritik", "Devanshi", "Dipak"];

console.log("Names with five letters:");
names.forEach((name) => {
    if (name.length === 5) {
        console.log(name);
    }
});

names.forEach((name, index) => {
    console.log(`Name ${index}: ${name}`);
});


/* ==========================================================
   11. some()
   Definition:
   some() checks whether at least one element satisfies a condition.
   It returns true if one matching element is found and false otherwise.
   Checking stops as soon as a matching element is found.
   ========================================================== */

let checkedAges = [21, 25, 24, 30, 45, 20];

console.log("Checked ages:", checkedAges);

let hasAgeAbove24 = checkedAges.some((age) => age > 24);
console.log("Does at least one age exceed 24?", hasAgeAbove24);
// true

let hasAgeBelow18 = checkedAges.some((age) => age < 18);
console.log("Does at least one age fall below 18?", hasAgeBelow18);
// false


/* ==========================================================
   12. every()
   Definition:
   every() checks whether all elements satisfy a condition.
   It returns true only if every element passes the condition.
   Checking stops as soon as one element fails the condition.
   ========================================================== */

let allAgesAbove24 = checkedAges.every((age) => age > 24);
console.log("Are all ages greater than 24?", allAgesAbove24);
// false

let allAgesAbove19 = checkedAges.every((age) => age > 19);
console.log("Are all ages greater than 19?", allAgesAbove19);
// true