//1

let alfabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
console.log(alfabet.length); 

//2
function minTekst(txt) {
  if (txt.length === 0) {
    return "Teksten er tom";
  } else {
    return "Teksten er ikke tom";
  }
}

console.log(minTekst(''));            
console.log(minTekst('Røyken VGS'));  

//3

let setning = "HELLO WORLD";
console.log(setning.indexOf("W"));

//4 
// charAt(0) tar bokstav fra start. at(-1) kan ta bokstav fra slutten.


//5
// slice og substring bruker start og slutt. substr bruker start og lengde.



//6

let text1 = "Apple, Banana, Kiwi";
console.log(text1.slice(7, 13));
   

//7
let text2 = "Apple, Banana, Kiwi";
console.log(text2.substring(7, 13));


//8
let text3 = "Apple, Banana, Kiwi";
console.log(text3.substr(7, 6));


//9
let text4 = "Hello World!";
console.log(text4.toUpperCase());



//10
let text5 = "Hello World!";
console.log(text5.toLowerCase());


//11
let text6 = " Røyken Videregående Skole ";
console.log(text6.trim().split(" "));






