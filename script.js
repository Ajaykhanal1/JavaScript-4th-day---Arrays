// Create Array
// let heroes = ["ironman","hulk","thor"];

let marks = [ 98,92,84,56,76,73];
console.log(marks);
console.log(marks.length);



console.log(typeof marks);

console.log(marks[0]);
marks[0]=11;
console.log(marks[0]);


///     Looping an Array
let heroes = ["ironman","hulk","thor","ajay"];
// for loop
for(let i = 0; i<heroes.length; i++){
    console.log(heroes[i]);
}


///         for of loop
for( let el of heroes){
    console.log(el.toUpperCase());
}


//      Sum of arry element 
marks = [ 98,92,84,56,76,73];
let sum = 0;
for(let m of  marks){
    sum+=m;
}
console.log("sum :",sum);


//      For average marks
let average = sum/marks.length;
console.log("Average Marks :",average);


//  Using Template literals
console.log(`Average marks is ${average} .`);


//  Offer 10% off in all item 
let items =[1000,1220,2300,1400,9000];
console.log(items)
for (let i=0;i<items.length;i++){
    let offer = items[i]/10;
    items[i] -=offer;
}
console.log(`10% Discount items :`);
console.log(items);

//  Array Method

// push() add to ends of array
let foods = ["Potato","Rice","Wheat","Maize"];
foods.push("Sugarcane","Ajay");

console.log(foods);

//pop() remove from the end 
foods.pop();
console.log(foods);

//  Concat()-- joins multiple array
foods = ["Potato","Rice","Wheat","Maize"];
items =[1000,1220,2300,1400,9000];
console.log(foods.concat(items));

// Unshift () -- insert in first place
foods = ["Potato","Rice","Wheat","Maize"];
console.log(foods.shift());
console.log(foods);

foods.unshift("AjAY");
console.log(foods);


//  Slice()-- Return index value from range
foods = ["Potato","Rice","Wheat","Maize"];
console.log(foods.slice(1,3));


// Splice() -- Change /remove original and add new 
foods = ["Potato","Rice","Wheat","Maize"];
foods.splice(0,1,"AJAY KHANAL");// start , no of item u want to delete and add item
console.log(foods)
