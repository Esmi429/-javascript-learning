function sum_numbers(){
    let x = 5
    let y = 10
    console.log(x+y)
}


function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return number + " is an Even number";
    } else {
        return number + " is an Odd number";
    }
}

// Calling the function
console.log(checkEvenOdd(10));
console.log(checkEvenOdd(7));
console.log(checkEvenOdd(20));
console.log(checkEvenOdd(15));

function checkEven(numbers){
    let result
    if(number % 2 ==0){
        result = "Even"
} else {
    result = "Odd"
}
    return result

}

let even1 = checkEven(10)
let even2 = checkEven(12)
console.log(even1)
console.log(even2)
