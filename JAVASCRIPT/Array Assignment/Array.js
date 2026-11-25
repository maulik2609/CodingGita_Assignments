// let colors = ["Red", "Blue", "Green"];
// colors.push("Yellow", "Black");
// console.log(colors);

// // Q2
// let nums = [];
// nums.push(5);
// nums.push(10);
// nums.push(15);
// console.log(nums);

// // Q3
// let arr = ["Pen", "Book"];
// arr.push("Eraser", "Scale");
// console.log(arr);

// // Q4
// // push() adds new elements at the end of an array.

// // Q5
// // Yes, push() modifies the original array.


// 2. pop()
// // Q1
// let nums = [10, 20, 30, 40, 50];

// let removed1 = nums.pop();
// let removed2 = nums.pop();

// console.log(nums);
// console.log(removed1);
// console.log(removed2);

// // Q2
// let colors = ["Red", "Blue", "Green"];

// let removed = colors.pop();

// console.log(colors);
// console.log(removed);

// // Q3
// let arr = [100, 200, 300, 400];

// let value = arr.pop();

// console.log(value);
// console.log(arr);

// // Q4
// // pop() returns the removed last element.

// // Q5
// // pop() returns undefined when the array is empty.


// 3. unshift()
// // Q1
// let languages = ["CSS", "JavaScript"];
// languages.unshift("HTML");
// console.log(languages);

// // Q2
// let nums = [20, 30];
// nums.unshift(5, 10);
// console.log(nums);

// // Q3
// let cities = [];
// cities.unshift("Ahmedabad");
// cities.unshift("Surat");
// cities.unshift("Rajkot");
// console.log(cities);

// // Q4
// // unshift() adds elements at the beginning of an array.

// // Q5
// // Yes, unshift() can add multiple elements in one call.


// 4. shift()
// // Q1
// let cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

// let removed = cities.shift();

// console.log(cities);
// console.log(removed);

// // Q2
// let nums = [10, 20, 30, 40];

// let removed1 = nums.shift();
// let removed2 = nums.shift();

// console.log(nums);
// console.log(removed1);
// console.log(removed2);

// // Q3
// let fruits = ["Apple", "Banana", "Mango"];

// let value = fruits.shift();

// console.log(value);
// console.log(fruits);

// // Q4
// // shift() removes the first element, while pop() removes the last element.

// // Q5
// // shift() returns the removed first element.


// 5. indexOf()
// // Q1
// let fruits = ["Apple", "Mango", "Banana", "Orange", "Grapes", "Kiwi"];

// console.log(fruits.indexOf("Banana"));
// console.log(fruits.indexOf("Pineapple"));

// // Q2
// let arr = ["A", "B", "C", "B", "D"];
// console.log(arr.indexOf("B"));

// // Q3
// let students = ["Jenil", "Mahir", "Arjun", "Krishna"];
// console.log(students.indexOf("Mahir"));

// // Q4
// // indexOf() returns -1 if the element is not found.

// // Q5
// // indexOf() returns the index of the first occurrence.


// 6. lastIndexOf()
// // Q1
// let arr = [10, 20, 30, 20, 40, 20];
// console.log(arr.lastIndexOf(20));

// // Q2
// let arr = ["X", "Y", "Z", "Y", "X"];

// console.log(arr.lastIndexOf("Y"));
// console.log(arr.lastIndexOf("X"));

// // Q3
// let nums = [10, 20, 30, 20, 50];
// console.log(nums.lastIndexOf(20));

// // Q4
// // indexOf() finds the first occurrence, while lastIndexOf() finds the last occurrence.

// // Q5
// // Use lastIndexOf() when you need the last position of a repeated element.


// 7. includes()
// // Q1
// let friends = ["Jenil", "Mahir", "Arjun", "Krishna"];

// if (friends.includes("Mahir")) {
//     console.log("Name found");
// } else {
//     console.log("Name not found");
// }

// // Q2
// let nums = [11, 22, 33, 44];

// console.log(nums.includes(33));
// console.log(nums.includes(55));

// // Q3
// let subjects = ["HTML", "CSS", "JavaScript", "Python"];

// console.log(subjects.includes("Python"));
// console.log(subjects.includes("Java"));

// // Q4
// // includes() returns true if the element exists, otherwise false.

// // Q5
// // Yes, includes() works with both numbers and strings.


// 8. reverse()
// // Q1
// let nums = [10, 20, 30, 40, 50];

// console.log(nums);
// nums.reverse();
// console.log(nums);

// // Q2
// let arr = ["A", "B", "C", "D"];
// arr.reverse();
// console.log(arr);

// // Q3
// let cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara"];

// cities.reverse();
// console.log(cities);

// // Q4
// // reverse() modifies the original array.

// // Q5
// // In-place means modifying the original array without creating a new array.


// 9. sort()
// // Q1
// let students = ["Jenil", "Mahir", "Arjun", "Krishna", "Yashvi"];

// students.sort();
// console.log(students);

// // Q2
// let animals = ["Dog", "Cat", "Elephant", "Ant"];

// animals.sort();
// console.log(animals);

// // Q3
// let nums = [40, 100, 5, 25];

// nums.sort();
// console.log(nums);

// // Q4
// // sort() converts numbers into strings and sorts them alphabetically by default.

// // Q5
// // Yes, sort() modifies the original array.


// 10. join()
// // Q1
// let languages = ["HTML", "CSS", "JavaScript", "Python"];

// let result = languages.join(" | ");
// console.log(result);

// // Q2
// let arr = ["HTML", "CSS", "JavaScript"];

// console.log(arr.join(" - "));

// // Q3
// let subjects = ["Maths", "Science", "Computer"];

// console.log(subjects.join(" / "));

// // Q4
// // Without a separator, join() uses a comma.

// // Q5
// // join() returns a string.


// 11. concat()
// // Q1
// let arr1 = [10, 20, 30];
// let arr2 = [40, 50, 60];

// let result = arr1.concat(arr2);

// console.log(result);
// console.log(arr1);
// console.log(arr2);

// // Q2
// let arr1 = [1, 2];
// let arr2 = [3, 4];

// let result = arr1.concat(arr2);
// console.log(result);

// // Q3
// let a = [1, 2];
// let b = [3, 4];
// let c = [5, 6];

// let result = a.concat(b, c);
// console.log(result);

// // Q4
// // No, concat() does not modify the original arrays.

// // Q5
// // Yes, concat() can combine multiple arrays in one call.


// 12. slice()
// // Q1
// let nums = [5, 10, 15, 20, 25, 30];

// let result = nums.slice(2, 5);
// console.log(result);

// // Q2
// let nums = [10, 20, 30, 40, 50];

// let result = nums.slice(1, 4);

// console.log(result);
// console.log(nums);

// // Q3
// let nums = [10, 20, 30, 40, 50, 60];

// let result = nums.slice(0, 3);
// console.log(result);

// // Q4
// // No, slice() does not modify the original array.

// // Q5
// // If the second argument is omitted, slice() extracts elements until the end.


// 13. splice()
// // Q1
// let students = ["Jenil", "Mahir", "Arjun"];

// students.splice(1, 0, "Krishna");
// console.log(students);

// // Q2
// let nums = [10, 20, 30, 40, 50];

// nums.splice(1, 2, 100);
// console.log(nums);

// // Q3
// let nums = [100, 200, 300];

// nums.splice(1, 1, 250);
// console.log(nums);

// // Q4
// // slice() creates a new array without modifying the original.
// // splice() modifies the original array by adding, removing, or replacing elements.

// // Q5
// // Yes, splice() changes the original array.


// 14. toString()
// // Q1
// let movies = ["Avatar", "Inception", "Joker", "Titanic"];

// let result = movies.toString();
// console.log(result);

// // Q2
// let nums = [1, 2, 3, 4];

// let result = nums.toString();
// console.log(result);

// // Q3
// let subjects = ["Maths", "Science", "Computer"];

// console.log(subjects.toString());

// // Q4
// // toString() converts an array into a comma-separated string.
// // join() allows us to choose our own separator.

// // Q5
// // toString() uses a comma (,) as the default separator.


// // 15. fill()
// // Q1
// let number = [1, 2, 3, 4, 5, 6];

// number.fill(10);
// console.log(number);

// // Q2
// let numsss = [1, 2, 3, 4, 5];

// numsss.fill(0);
// console.log(numsss);

// // Q3
// let arra = [1, 2, 3, 4];

// arra.fill("Hello");
// console.log(arra);

// // Q4
// // Yes, fill() modifies the original array.

// // Q5
// // Yes, fill() can change a specific part of an array using start and end indexes.

// let numss = [1, 2, 3, 4, 5];

// numss.fill(0, 1, 4);
// console.log(numss);