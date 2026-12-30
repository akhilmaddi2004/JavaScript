// functions

// Declaration
// function myFun(a,b){
//     return a+b 
// }
// console.log(myFun(4,1))

// Expression
// const add = function(a,b){
//     return a+b 
// }
// console.log(add(4,1))

// arrow
// const add = (a,b) =>{
//     return a+b 
// }
// console.log(add(4,1));


// const add = (a,b) => a+b
// const sub = (a,b) => a-b
// console.log(add(4,1));
// console.log(sub(4,1));

// Arrays
// let arr = new array()

let arr = [412,5253,234,632,8655,256,464]
// let arr1 = [100,200,300]

// let newArr = [...arr,500,...arr1,6000]

// console.log(newArr)

// console.log(arr);
// console.log(arr1);

// arr.forEach((v,i,a) => {
//     console.log(i,v,arr);
    
// })

// let newArr1 = arr.map(val => val)
// console.log(newArr1);

// let evenarr = arr.filter(val => val%2===0)
// console.log(evenarr);

// objects (dict)
// let obj = new obj()
let obj = {
    id: 1,
    name: "akhil",
    age: 22,
    loc: "hyd",
    sayHi: function() {
        console.log("hello")
    },
    techstack: ['html','css','python','js']
}
console.log(obj.id);
console.log(obj.name);
console.log(obj.age);
console.log(obj.loc);
obj.sayHi();
console.log(obj.techstack[1]);