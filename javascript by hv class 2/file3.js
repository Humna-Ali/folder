// primitive vs reference datatype
let num1 = 9;
let num2 = num1;
console.log(num1);//9
console.log(num2);//9
num1++;
console.log("after increament in num1")
console.log(num1);//10
console.log(num2);//9



// referrence datatype

let array1 =["item1","item2","item3"]
let array2 = array1;
console.log(array1);
console.log(array2);
array1.push("item4");
console.log("after adding one Element")
console.log(array1);
console.log(array2);


