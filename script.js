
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
}

console.log(person.fullName);
console.log(person.age);
console.log(person.isStudent);
console.log(person.hobbies[1]);
console.log(person.address.country);

for(const property in person.address){
console.log(person.address[property]);
};

class Person{
  constructor(name, age,...address){
    this.name = name;
    this.age = age;
    this.address = new Address(...address);
  }
}

class Address{
  constructor(street, city, country){
    this.street = street;
    this.city = city;
    this.country = country;
  }
};

const person1 = new Person('Tasin', 23, 'karnaphuli',
                                        'chattagram',
                                        'Bangladesh');

const person2 = new Person('Kamrul', 31, 'karnaphuli',
                                        'chattagram',
                                        'Bangladesh');

const person3 = new Person('Anter', 41, 'karnaphuli',
                                        'chattagram',
                                        'Bangladesh',);

console.log(person1.address);