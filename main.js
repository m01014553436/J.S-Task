// console.log("Hello SOC welcome to JS");
// const heading = document.getElementById("my-head");
// heading.innerText = "Hello Gemy";


// alert("Hello Police Man");

// let userName = prompt("Please Enter Your Name");

// if (userName === null || userName.length < 4) {
//     alert("Invalid Name. Name Must Be At Least 4 Characters");
// } else {

//     let userAge = prompt("Please Enter Your Age");

//     if (userAge === null || userAge === "" || isNaN(userAge) || Number(userAge) <= 0) {
//         alert("Invalid Age. Please Enter a Valid Number");
//     } else {

//         userAge = Number(userAge);

//         let policeOfficer = confirm("Are You a Police Officer?");

//         if (policeOfficer === true) {
//             console.log(`
// Name: ${userName}
// Age: ${userAge}
// Police Officer: Yes
// Accepted in S.O.C`);
//         } else {
//             console.log(`
// Name: ${userName}
// Age: ${userAge}
// Police Officer: No
// Accepted in I.T.I`);
//         }
//     }
// }

// alert("Welcome to Calculator");

// let firstNum = prompt("Please Enter First Number");

// if (firstNum === null || firstNum === "" || isNaN(firstNum)) {
//     alert("Invalid First Number. Program Stopped");
// } else {

//     firstNum = Number(firstNum);

//     let operation = prompt("Please Enter Operation (+, -, *, /)");

//     if (operation === null || !["+", "-", "*", "/"].includes(operation)) {
//         alert("Invalid Operation. Program Stopped");
//     } else {

//         let secondNum = prompt("Please Enter Second Number");

//         if (secondNum === null || secondNum === "" || isNaN(secondNum)) {
//             alert("Invalid Second Number. Program Stopped");
//         } else {

//             secondNum = Number(secondNum);

//             if (operation === "+") {
//                 console.log(firstNum + secondNum);
//             } else if (operation === "-") {
//                 console.log(firstNum - secondNum);
//             } else if (operation === "*") {
//                 console.log(firstNum * secondNum);
//             } else if (operation === "/") {

//                 if (secondNum === 0) {
//                     alert("Cannot Divide By Zero");
//                 } else {
//                     console.log(firstNum / secondNum);
//                 }
//             }
//         }
//     }
// }



// let day = Number(prompt("Please Enter Day"));

// switch (0) {
//     case 0:
//         day = "Sunday";
//         break;
//     case 1:
//         day = "Monday";
//         break;
//     case 2:
//         day = "Tuesday";
//         break;
//     case 3:
//         day = "Wednesday";
//         break;
//     case 4:
//         day = "Thursday";
//         break;
//     case 5:
//         day = "Friday";
//         break;
//     case 6:
//         day = "Saturday";
//         break;
//     default:
//         console.log(`day in not valid`)
// }

// console.log(day);

// var count = 0;
// while (count <= 10) {
//     console.log(count);
//     count++;
// }

// let i = 0;
// do {
//     i += 1;
//     console.log(i)
// } while (i < 5);
// for (var count = 0; count < 10; count++)
//     console.log(count);




// let i, j;
// let sum = 0;
// for (i = 0, j = 10; i < 10; i++, j--)
//     sum += i * j;
// console.log(sum);


// for (var count = 0; count <= 100; count += 2)
//     console.log(count);


// let sum = 0

// for (let count = 0; count <= 100; count += 1)
//     if (count % 2 && count !== 0) {
//         sum += count;
//     }
// console.log(sum);



// for (let count = 0; count <= 100; count++) {
//     if (count >= 50 && count <= 60) {
//         continue;
//     } else {
//         console.log(count)
//     }
// }




// for (let count = 0; count <= 100; count++) {
//     if (count >= 50 && count <= 60) {
//         break;
//     } else {
//         console.log(count)
//     }
// }




// function guess() {
//     let number;
//     let check;
//     do {
//         number = Number(prompt("Please Enter Num from 1 to 10:".trim))
//         if (Number == "" || Number.isNaN(number))
//     } while (Number.isNaN);



// }
// function vowel_count(str) {
//     let vowel = 'aeiouAEIOU';
//     let vouelcount = 0;
//     for (let x = 0; x < str.length; x++) {
//         if (vowel.indexOf(str[x]) !== -1) {
//             vouelcount += 1;
//         }
//     }
//     return vouelcount;
// }
// console.log(vowel_count("Is quick"))




// function isPalindrome(str) {
//     for (let x = 0, y = str.length - 1; x < str.length, y => 0; x++, y--) {
//         if (str[x] !== str[y]) {
//             return false;
//         }
//     }
//     return true;
// }
// let Palindrome = 'ekitike'.toLowerCase()
// if (isPalindrome(Palindrome)) {
//     console.log("palindrome")
// } else {
//     console.log("is not palindrome")
// }



// function countDigit(num, Digit) {
//     let count = 0;
//     num = String(num)
//     Digit = String(Digit)
//     for (i = 0; i <= num.length - 1; i++) {
//         if (num[i] === Digit) {
//             count++;
//         }
//     }
//     return count;
// }
// console.log(countDigit(222, 2))

// function formDiscountedPrice(priceText, discountPercent) {

//     priceText = Number(priceText.trim())
//     discountPercent = Number(discountPercent)
//     discount = String((priceText - (priceText * discountPercent / 100)).toFixed(2))
//     return discount;
// }
// console.log(`$${formDiscountedPrice("100", "20")}`)


// let arr = [1, 3, 4, 7, NaN, null, 2, 4, 5]
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i]) {
//         console.log(arr[i])
//     }
// }


// const fruits = ["Apple", "Banana", "Orange", ];
// fruits.splice(1, 0., "aya ", "smaha")
// console.log(fruits)




// const myStudents = ["omar ", "ahmed ", "mohamed"];
// const newStudents = myStudents.map(function(e) {
//     return e.toUpperCase();
// })
// console.log(newStudents)

// function showGrade(userName, grade, callback) {
//     let result;

//     switch (true) {
//         case grade >= 80:
//             result = callback("A");
//             break;



//         case grade >= 70:
//             result = callback("B");
//             break;

//         case grade >= 60:
//             result = callback("C");
//             break;

//         case grade >= 50:
//             result = callback("D");
//             break;

//         default:
//             result = callback("F");
//     }
//     console.log(`Hello ${userName }, Your Grade is ${result}`);
// }



// showGrade("Ahmed", 65, function(grade) {
//     return grade;
// });

// showGrade("Ahmed", 65, function(grade) {

//     switch (grade) {
//         case "A":
//             return "Excellent";

//         case "B":
//             return "Very Good";

//         case "C":
//             return "Good";

//         case "D":
//             return "Pass";

//         default:
//             return "Fail";
//     }
// })



// let arr = [10, "mohamed", true, undefined, "aya samaha", "x"]
// let numFilter = arr.filter(function(element) {


//     if (typeof element === "string" && element.length > 3) {
//         return element
//     }
// })
// console.log(numFilter)


// let arr = [1, 2, 3, , 4, 5, 6, 7, 8, 9, 10];


// console.log(arr.some(e => e % 2 == 0));




// let student = {
//     StudentName: "Gemy",
//     Track: "Python",
//     changeTrack: function(arg) {
//         this.Track = arg;
//     }
// }
// student.changeTrack("js");
// console.log(student.Track)



// let personal = {
//     Name: "Gemy",
//     Track: "Flutter",
//     Jop: "PoliceMan",
//     Age: "24",
//     Cource: "I.T.I"
// }
// for (const key in personal) {
//     console.log(`your ${key} is ${personal[key]}`)
// }


// let myIntervalIf = setInterval(() => {
//     console.log("Congratulition,i won iphone17")
// }, 2000)


// let button = document.getElementById("gemy")
// button.addEventListener("click", () => {

//     clearInterval(myIntervalIf)
// })



// var contDiv = document.getElementById('container');
// console.log(contDiv)



// var obj = document.getElementsByName("hoppy");
// for (let i = 0; i < obj.length; i++) {
//     console.log(obj[i])
// }
// let myHeading = document.getElementById("my-head");
// myHeading.innerText = "Welcome 3m Maher"
// myHeading.innerHTML = "Welcome <span>gemy<span/> ";
// myHeading.textContent = "Welcome <span>gemy<span/> ";




// let getParagraphsClass = document.getElementsByClassName("description first")
// let convertClass = Array.from(getParagraphsClass)
// console.log(convertClass.constructor === Array)

// convertClass.forEach((element) => {
//     console.log(element.innerText)
// })



// let node = document.createElement("LI");
// node.innerText = "Maher beh"
// let div = document.getElementById("mydiv")
// div.appendChild(node)