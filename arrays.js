let arr=[1,2,3,"four","five",false]

console.log(arr[3])
console.log(arr.at(0))
console.log(arr.at(-1))

console.log(arr.length)
console.log(arr.slice(3,5))

console.log(arr.includes("six"))
console.log(arr.includes(1))

console.log(arr.reverse())

arr.push(7,8)
console.log(arr)

arr.unshift("mango","Apple")
console.log(arr)

arr.splice(1,2)
console.log(arr)

arr.splice(4,2,"100","200")
console.log(arr)

arr.splice(2,0,true,false)
console.log(arr)

let nested=[1,2[3,4,5]]
console.log[2][1]