
//SECTION 1: WHAT IS AN OBJECT? 

// Q1
let book = {
    title: "JavaScript",
    author: "John",
    pages: 250
};
console.log(book);

// Q2
let data = {
    name: "Rahul",
    age: 20,
    isStudent: true
};
console.log(data);

// Q3
let person = {
    name: "Rahul",
    age: 20,
    isStudent: true,
    hobbies: ["Gaming", "Cricket"],
    address: {
        city: "Delhi",
        pincode: 110001
    }
};
console.log(person);

// Q4
let details = {
    name: "Rahul",
    age: 20,
    isStudent: true,
    hobbies: ["Gaming", "Cricket"],
    address: { city: "Delhi" },
    greet: function() {
        console.log("Hello");
    }
};
console.log(details);
details.greet();

// Q5
let student = {
    name: "Rahul",
    greet: function() {
        return "Hello " + this.name;
    }
};
console.log(student.greet());


//  SECTION 2: WHY DO WE NEED OBJECTS? 

// Q1
let person2 = {
    name: "Rahul",
    age: 20,
    city: "Delhi"
};
console.log(person2);

// Q2
let product = {
    name: "Laptop",
    price: 50000,
    available: true
};
console.log(product);

// Q3
// Objects group related data together and make it easier to manage.

// Q4
let student2 = {
    name: "Rahul",
    age: 20,
    marks: 85
};

let book2 = {
    title: "JavaScript",
    author: "John",
    pages: 250
};
console.log(student2);
console.log(book2);

// Q5
let car = {
    brand: "Toyota",
    model: "Fortuner",
    color: "Black",
    price: 4000000,
    year: 2025
};
console.log(car);


//  SECTION 3: CREATING OBJECTS 

// Q1
let student3 = {
    name: "Rahul",
    age: 20,
    marks: 85
};
console.log(student3);

// Q2
let student4 = new Object();
student4.name = "Rahul";
student4.age = 20;
student4.marks = 85;
console.log(student4);

// Q3
function Car(brand, model) {
    this.brand = brand;
    this.model = model;
}
let car1 = new Car("Toyota", "Fortuner");
let car2 = new Car("BMW", "X5");
console.log(car1);
console.log(car2);

// Q4
let employee1 = {
    name: "Rahul",
    salary: 30000,
    department: "IT"
};

function Employee(name, salary, department) {
    this.name = name;
    this.salary = salary;
    this.department = department;
}
let employee2 = new Employee("Rahul", 30000, "IT");
console.log(employee1);
console.log(employee2);

// Q5
function Student(name, age, marks) {
    this.name = name;
    this.age = age;
    this.marks = marks;
}
let students = [
    new Student("Rahul", 20, 85),
    new Student("Amit", 21, 90),
    new Student("Jay", 19, 75)
];
console.log(students);


//  SECTION 4: ACCESSING OBJECT PROPERTIES 
// Q1
let s1 = { name: "Rahul", age: 20 };
console.log(s1.name);
console.log(s1.age);

// Q2
let s2 = {
    name: "Rahul",
    "student city": "Delhi"
};
console.log(s2["student city"]);

// Q3
let key = "name";
console.log(s1[key]);

// Q4
let s3 = {
    name: "Rahul",
    age: 20,
    city: "Delhi",
    marks: 85,
    course: "JavaScript"
};
console.log(s3.name);
console.log(s3.age);
console.log(s3.city);
console.log(s3.marks);
console.log(s3.course);

console.log(s3["name"]);
console.log(s3["age"]);
console.log(s3["city"]);
console.log(s3["marks"]);
console.log(s3["course"]);

// Q5
let key2 = "name";
console.log(s1[key2]); // Correct
console.log(s1.key2);  // Incorrect


//  SECTION 5: ADDING NEW PROPERTIES

// Q1
let s4 = { name: "Rahul", age: 20 };
s4.marks = 85;
console.log(s4);

// Q2
let s5 = { name: "Rahul" };
s5["student city"] = "Delhi";
console.log(s5);

// Q3
let s6 = {};
s6.name = "Rahul";
s6.age = 20;
s6.city = "Delhi";
s6.marks = 85;
console.log(s6);

// Q4
let s7 = { name: "Rahul", age: 20 };
s7.marks = 85;
s7["student city"] = "Delhi";
console.log(s7);

// Q5
let person3 = {};
person3.name = "Rahul";
person3.age = 20;
person3["home city"] = "Delhi";
person3["phone number"] = 1234567890;
console.log(person3);


//  SECTION 6: UPDATING PROPERTY VALUES 

// Q1
let s8 = { name: "Rahul", age: 20 };
s8.age = 21;
console.log(s8);

// Q2
let s9 = { name: "Rahul", age: 20, city: "Delhi" };
s9.age = 21;
s9["city"] = "Mumbai";
console.log(s9);

// Q3
let s10 = { name: "Rahul", age: 20, marks: 70 };
console.log("Before:", s10);
s10.age = 21;
s10.marks = 90;
console.log("After:", s10);

// Q4
let s11 = { age: 20 };
console.log(s11);
s11.age = "Twenty";
console.log(s11);

// Q5
let s12 = { name: "Rahul", age: 20 };
let newName = "Amit";
let newAge = 21;
s12.name = newName;
s12.age = newAge;
console.log(s12);


// SECTION 7: DELETING PROPERTIES 
// Q1
let s13 = { name: "Rahul", age: 20, marks: 85 };
delete s13.age;
console.log(s13);

// Q2
let s14 = { name: "Rahul", age: 20 };
delete s14.city;
console.log(s14);

// Q3
let s15 = {
    name: "Rahul",
    age: 20,
    city: "Delhi",
    marks: 85
};
delete s15.age;
delete s15.city;
console.log(s15);

// Q4
let s16 = { name: "Rahul", age: 20 };
if ("age" in s16) {
    delete s16.age;
}
console.log(s16);

// Q5
let s17 = { name: "Rahul", age: 20 };
delete s17.age;
console.log(s17.age); // undefined


// SECTION 8: OBJECTS CAN STORE ANYTHING

// Q1
let s18 = {
    name: "Rahul",
    hobbies: ["Cricket", "Gaming", "Reading"]
};
console.log(s18.hobbies);

// Q2
let s19 = {
    name: "Rahul",
    address: {
        city: "Delhi",
        pincode: 110001
    }
};
console.log(s19.address);

// Q3
let product2 = {
    name: "Mobile",
    colors: ["Black", "White", "Blue"],
    manufacturer: {
        name: "Samsung",
        country: "Korea"
    }
};
console.log(product2);

// Q4
let s20 = {
    name: "Rahul",
    age: 20,
    getDetails: function() {
        return this.name + " is " + this.age + " years old";
    }
};
console.log(s20.getDetails());

// Q5
let s21 = {
    name: "Rahul",
    age: 20,
    hobbies: ["Gaming", "Cricket"],
    address: { city: "Delhi" },
    greet: function() {
        return "Hello " + this.name;
    }
};
console.log(s21.name);
console.log(s21.hobbies);
console.log(s21.address.city);
console.log(s21.greet());

//  SECTION 9: METHODS & THIS KEYWORD 

// Q1
let obj1 = {
    greet: function() {
        console.log("Hello Student");
    }
};
obj1.greet();

// Q2
let obj2 = {
    name: "Rahul",
    greet: function() {
        console.log("Hello " + this.name);
    }
};
obj2.greet();

// Q3
let obj3 = {
    name: "Rahul",
    marks: 85,
    getDetails: function() {
        return this.name + " " + this.marks;
    }
};
console.log(obj3.getDetails());

// Q4
let obj4 = {
    name: "Rahul",
    marks: 75,
    checkPass: function() {
        if (this.marks >= 40) {
            return "Pass";
        } else {
            return "Fail";
        }
    }
};
console.log(obj4.checkPass());

// Q5
let obj5 = {
    firstName: "Rahul",
    lastName: "Patel",
    age: 20,

    fullName: function() {
        return this.firstName + " " + this.lastName;
    },

    checkAdult: function() {
        if (this.age >= 18) {
            return "Adult";
        } else {
            return "Minor";
        }
    }
};
console.log(obj5.fullName());
console.log(obj5.checkAdult());


// SECTION 10: LOOPING THROUGH AN OBJECT 

// Q1
let obj6 = { name: "Rahul", age: 20, marks: 85 };
for (let key in obj6) {
    console.log(key);
}

// Q2
let obj7 = { name: "Rahul", age: 20, marks: 85 };
for (let key in obj7) {
    console.log(obj7[key]);
}

// Q3
let obj8 = { name: "Rahul", age: 20, marks: 85 };
for (let key in obj8) {
    console.log(key + ": " + obj8[key]);
}

// Q4
let obj9 = { name: "Rahul", age: 20, marks: 85 };
let count = 0;
for (let key in obj9) {
    count++;
}
console.log("Total Properties:", count);

// Q5
let obj10 = {
    name: "Rahul",
    age: 20,
    marks: 85,
    city: "Delhi",
    percentage: 90
};
for (let key in obj10) {
    if (typeof obj10[key] === "number") {
        console.log(key + ": " + obj10[key]);
    }
}


//  SECTION 11: NESTED OBJECTS 

// Q1
let obj11 = {
    name: "Rahul",
    address: {
        city: "Delhi",
        pincode: 110001
    }
};
console.log(obj11);

// Q2
console.log(obj11.address.city);

// Q3
let company = {
    name: "Google",
    address: {
        city: "Delhi",
        country: "India"
    },
    employees: ["Rahul", "Amit", "Jay"]
};
console.log(company);

// Q4
for (let key in obj11.address) {
    console.log(key + ": " + obj11.address[key]);
}

// Q5
let obj12 = {
    name: "Rahul",
    address: {
        location: {
            city: "Delhi",
            pincode: 110001
        }
    }
};
console.log(obj12.address.location.city);


// SECTION 12: ARRAY OF OBJECTS 

// Q1
let students2 = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 90 },
    { name: "Jay", marks: 75 }
];
console.log(students2[0].name);

// Q2
for (let i = 0; i < students2.length; i++) {
    console.log(students2[i].name);
    console.log(students2[i].marks);
}

// Q3
let products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Tablet", price: 15000 }
];
for (let i = 0; i < products.length; i++) {
    console.log(products[i].name);
}

// Q4
let highest = students2[0];
for (let i = 1; i < students2.length; i++) {
    if (students2[i].marks > highest.marks) {
        highest = students2[i];
    }
}
console.log(highest);

// Q5
let students3 = [
    { name: "Rahul", marks: 85 },
    { name: "Amit", marks: 90 },
    { name: "Jay", marks: 75 },
    { name: "Karan", marks: 80 },
    { name: "Raj", marks: 70 }
];

let total = 0;
for (let i = 0; i < students3.length; i++) {
    total = total + students3[i].marks;
}
let average = total / students3.length;
console.log("Total:", total);
console.log("Average:", average);


//  SECTION 13: OBJECTS VS ARRAYS 

// Q1
let singleStudent = {
    name: "Rahul",
    age: 20,
    marks: 85
};
console.log(singleStudent);

// Q2
let studentNames = ["Rahul", "Amit", "Jay"];
console.log(studentNames);

// Q3
let book3 = {
    title: "JavaScript",
    author: "John"
};
let books = ["JavaScript", "Python", "HTML"];
console.log(book3);
console.log(books);

// Q4
// Object stores key-value pairs.
// Array stores multiple values using index numbers.

// Q5
let employee = {
    name: "Rahul",
    age: 20,
    salary: 30000
};

let employees = [
    { name: "Rahul", age: 20 },
    { name: "Amit", age: 21 },
    { name: "Jay", age: 22 }
];
console.log(employee);
console.log(employees);


// = SECTION 14: CHECKING PROPERTIES & KEYS / VALUES 

// Q1
let obj13 = { name: "Rahul", age: 20 };
console.log("age" in obj13);

// Q2
let obj14 = { name: "Rahul", age: 20, marks: 85 };
console.log(Object.keys(obj14));

// Q3
console.log(Object.values(obj14));
console.log(Object.entries(obj14));

// Q4
if ("age" in obj13) {
    console.log(obj13.age);
} else {
    console.log("Not found");
}

// Q5
let obj15 = {
    name: "Rahul",
    age: 20,
    marks: 85,
    city: "Delhi"
};
let keys = Object.keys(obj15);
console.log("Total Properties:", keys.length);


//  SECTION 15: COMPLETE EXAMPLE 

// Q1
let student5 = {
    name: "Rahul",
    scores: [80, 90, 70],

    getTotal: function() {
        let total = 0;
        for (let i = 0; i < this.scores.length; i++) {
            total = total + this.scores[i];
        }
        return total;
    }
};
console.log(student5.getTotal());

// Q2
let student6 = {
    name: "Rahul",
    scores: [80, 90, 70, 85, 95],

    getAverage: function() {
        let total = 0;
        for (let i = 0; i < this.scores.length; i++) {
            total = total + this.scores[i];
        }
        return total / this.scores.length;
    }
};
console.log(student6.getAverage());

// Q3
let student7 = {
    name: "Rahul",
    scores: [80, 90, 70],

    getDetails: function() {
        let total = 0;
        for (let i = 0; i < this.scores.length; i++) {
            total = total + this.scores[i];
        }

        let average = total / this.scores.length;

        return {
            total: total,
            average: average
        };
    }
};
console.log(student7.getDetails());

// Q4
let student8 = {
    name: "Rahul",
    scores: [80, 90, 70, 95, 85],

    getHighest: function() {
        let highest = this.scores[0];

        for (let i = 1; i < this.scores.length; i++) {
            if (this.scores[i] > highest) {
                highest = this.scores[i];
            }
        }
        return highest;
    }
};
console.log(student8.getHighest());

// Q5
let student9 = {
    name: "Rahul",
    scores: [80, 90, 70, 85, 95],

    getAverage: function() {
        let total = 0;

        for (let i = 0; i < this.scores.length; i++) {
            total = total + this.scores[i];
        }

        return total / this.scores.length;
    },

    getGrade: function() {
        let average = this.getAverage();

        if (average >= 80) {
            return "A";
        } else if (average >= 60) {
            return "B";
        } else {
            return "C";
        }
    }
};
console.log("Average:", student9.getAverage());
console.log("Grade:", student9.getGrade());


// SECTION 16: COMMON MISTAKES

// Q1
let obj16 = { name: "Rahul", age: 20 };
let key3 = "name";
console.log(obj16.key3);  // Wrong
console.log(obj16[key3]); // Correct

// Q2
let obj17 = {
    name: "Rahul",
    "home city": "Delhi"
};
console.log(obj17["home city"]);

// Q3
let obj18 = {
    age: 20,
    name: "Rahul",
    marks: 85
};
console.log(obj18.name);
console.log(obj18.age);
console.log(obj18.marks);

// Q4
let obj19 = {
    name: "Rahul",
    greet: function() {
        console.log("Hello " + this.name);
    }
};
obj19.greet();

// Q5
// Three common mistakes:
// 1. Incorrect property name.
// 2. Incorrect access of keys containing spaces.
// 3. Forgetting this when accessing object properties.

let obj20 = {
    name: "Rahul",
    age: 20,
    "home city": "Delhi",

    greet: function() {
        console.log(this.name);
        console.log(this.age);
        console.log(this["home city"]);
    }
};
obj20.greet();
