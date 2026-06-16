# JavaScript Classes and Objects

This repository contains examples of working with **objects** and **classes** in JavaScript.  
It demonstrates nested objects, iterating over properties, and using ES6 classes with constructors and composition.

---

## 🚀 Features
- Create and access object properties
- Nested objects with loops
- ES6 class constructors
- Rest parameters in constructors
- Composition: `Person` class containing an `Address` class

---

## 📂 Code Examples

### 🧑 Object with Nested Properties
```js
const person = {
  fullName: "Tauhidul Islam",
  age: 23,
  isStudent: true,
  hobbies: ['riding', 'gaming', 'travelling'],
  address: {
    street: 'karnaphuli',
    city: 'chittagong',
    country: 'bangladesh'
  }
};

console.log(person.fullName);        // Tauhidul Islam
console.log(person.age);             // 23
console.log(person.isStudent);       // true
console.log(person.hobbies[1]);      // gaming
console.log(person.address.country); // bangladesh

for (const property in person.address) {
  console.log(person.address[property]);
}
