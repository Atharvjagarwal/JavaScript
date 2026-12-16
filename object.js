/*
    =====================================
    JavaScript Objects - Practice
    =====================================

    An object stores related data and functions using key-value pairs.
    A property is a key with a value.
    A method is a function stored as an object property.
*/


// Variables, properties, and object keys are separate.
// This variable is outside the person object.
let Name = "Atharv"; 


/* ==========================================================
   1. Creating an object

   An object is written inside curly brackets {}.
   Each property is written as:
   key : value
   ========================================================== */

let person = {
    // Properties containing primitive values
    Name: "Kilvish",
    id: 17,
    married: false,

    // An array can also be stored as an object property.
    hobbies: ["Football", "Movies", "Grind"],

    // An object can contain another object as a property.
    address: {
        place: "Bhopal",
        state: "Madhya Pradesh"
    },

    // This is a method because it stores a function.
    printData: function () {
        // this refers to the person object that called the method.
        console.log(this.Name);
    }
};


/* ==========================================================
   2. Accessing object properties
   
   Dot notation:
   object.property
   
   It is commonly used when the property name is already known.
   ========================================================== */

console.log("Complete person object:", person);
// Displays all properties and values of the person object.

console.log("Person name:", person.Name);
// person.Name returns "Kilvish".

console.log("Outer variable Name:", Name);
// Name is "Atharv" because it is a separate variable outside
// the person object.


/* ==========================================================
   3. Calling an object method

   A method is called using the dot operator and parentheses.
   object.methodName()
   ========================================================== */

person.printData();
// Inside printData(), this.Name refers to person.Name:
// "Kilvish"


/* ==========================================================
   4. Modifying, adding, and deleting object properties

   Properties can be changed using dot notation:
   object.property = newValue

   A new property is added in the same way. If the property
   does not already exist, JavaScript creates it.

   delete removes an existing property from the object.
   ========================================================== */

let movies = {
    movieName : "Dhoom3",
    actor : "Ameer Khan",
    actress : "Katrina",
    songs : ["Kamali", "Dhoom Machale"]
}

console.log("Original movies object:", movies);

// Change existing property values.
movies.movieName = "Dhoom2";
movies.actor = "Hritik";
movies.actress = "Aishwarya";
console.log("Updated movies object:", movies);

// Access the songs array stored inside the movies object.
console.log("Movie songs:", movies.songs);

// Add new properties to the object.
movies.ratings = 9.0;
movies.lang = "Hindi";
console.log("Object after adding ratings and lang:", movies);

// Remove the songs property.
delete movies.songs;
console.log("Object after deleting songs:", movies);


/* ==========================================================
   5. Object.keys(), Object.values(), and Object.entries()

   Object.keys() returns an array containing property names.
   Object.values() returns an array containing property values.
   Object.entries() returns an array of [key, value] pairs.
   ========================================================== */

console.log("Property names:", Object.keys(movies));

console.log("Property values:", Object.values(movies));

console.log("Property entries:", Object.entries(movies));


/* ==========================================================
   6. Object.seal()

   Object.seal() prevents the addition or deletion of properties.
   Existing properties can still be changed.

   Object.isSealed() checks whether an object is sealed.
   ========================================================== */

let actor = {
    Name : "Rajani",
    movie : "Jailer",
    age : 76,
    language : "Tamil"
}

console.log("Original actor:", actor);

Object.seal(actor);

// Existing properties can be modified after sealing.
actor.movie = "Jailer2";

// New properties cannot be added and existing properties cannot be deleted.
actor.award = "National Award";
delete actor.movie;
console.log("Actor after seal operations:", actor);

console.log("Is actor sealed?", Object.isSealed(actor));


/* ==========================================================
   7. Object.freeze()

   Object.freeze() prevents existing properties from being changed,
   new properties from being added, and existing properties from
   being deleted.

   Object.isFrozen() checks whether an object is frozen.
   ========================================================== */

Object.freeze(actor);
actor.Name = "Abhitabh";
delete actor.language;

console.log("Frozen actor object:", actor);
console.log("Is actor frozen?", Object.isFrozen(actor));


/* ==========================================================
   8. Object.assign()

   Object.assign() copies properties from one or more source objects
   into a target object.

   Syntax:
   Object.assign(targetObject, sourceObject)
   ========================================================== */

let actor2 = {
    Name : "Rajani",
    movie : "Jailer",
    age : 76,
    language : "Tamil"
}

Object.assign(actor2, {
    daughter : "Soundarya",
    daughter2 : "Aishwarya"
})
console.log("Actor2 after Object.assign():", actor2);