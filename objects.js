let person = {
    name: "Alice Kamau",
    address: "123 fifth st",
    'is student' : false,
    'age' : 26


}

console.log(person.name)
console.log(person["is student"])
console.log(person['age'])

person.name = "Jane"
console.log(person)


person.job_title ="QA Engineer"
console.log(person)

console.log(Object.keys(person))
console.log(Object.values(person))
console.log(Object.entries(person))