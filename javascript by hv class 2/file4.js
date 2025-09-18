//  how to clone array     clone means array ki copy kesay bana saktay hein 
// let array1 =["item1","item2",'item3'];
// let array2 = array1;
// console.log(array1===array2);

// let array1 =["item1","item2",'item3'];
// let array2 = ["item1","item2",'item3'];
// console.log(array1===array2);
// array1.push("banana");
// console.log(array1 );
// console.log(array2 );



// let array1 =["item1","item2",'item3'];
// let array2 = array1;
// console.log(array1);
// console.log(array2);
// array1.push("banana");
// console.log(array1);
// console.log(array2);

// let array1 =["item1","item2"];
// array1.push("banana");
// console.log(array1);
// console.log(array1);
// // let array2 = ["item1","item2",'item3'];
// // we can clone through slice method 
// let array2=array1.slice(0);
// console.log(array2);

// we can also clone using concat method 

// let array1 = [1,2,3,4,5];
// let array2=[].concat(array1);
// array1.push(6);
// console.log(array1===array2);
// console.log(array1);
// console.log(array2);


// let array1= [1,2,3,4,5];
// let array2=[].concat(array1);
// array1.push(2.3);
// console.log(array1===array2);
// console.log(array1);
// console.log(array2);

// new way 
// we can also clone array using spread  operator
// let array1= [1,2,3];
// let array2 =[...array1];
// array1.push(9,10);
// console.log(array1===array2);
// console.log(array1);
// console.log(array2);


// let array1= [1,11,10];
// let array2=[...array1];
// array2.push(90,100,190);
// console.log(array1===array2);
// console.log(array1);
// console.log(array2);

// array2 ke andar phelay array1 ke items chaiyeh heun or phir or bhi items add kaene hein
let array1= [1,11,10];
let array2=[...array].concat("bnaaba",100,190);
console.log(array1===array2);
console.log(array1);
console.log(array2);
