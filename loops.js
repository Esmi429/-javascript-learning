for(let i=1; i <= 10; i++){
    console.log(i)

}

for(let i = 180; i >= 110; i--){
    console.log(i);

}

for(let i = 25; i <= 50; i++){
    if(i % 2 !==0) {
        console.log(i);
    }
}
// using the array below append even numbers in a new array called even
let numbers = [102,33,21,20,2,4,77,30]
let even = []
for( let i = 0; i < numbers.length ; i++){
    if(numbers[i] % 2 == 0){
        console.log(i)
    }
}


console.log(even);

let my_arr= [23, 'Jane', 560, ['Lesson', 'Maths', {'currency' : 'KES'}], 987, 76,'John']

console.log(my_arr[3][2].currency)

let x = [1,2,3,4]
console.log(x.join('-'))

console.log(x.join(''))

let pops = {"0-50m" : 0, "51-100m" : 0, ">100" : 0 }

for(let i = 0; i < countries.length; i++){
    let population = countries[i].population
    if( population >= 0 && population <= 50_000_000){
        pops["0-50m"]++

    }else if (population > 50_000_000 && population < 100_000_000){
           pops["51-100m"]++
    }else{
        pops['>100m']++
    }
}

console.log(pops)