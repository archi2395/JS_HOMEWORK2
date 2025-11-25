'use strict' ;
let name = prompt("Enter your name");
let age = prompt("Enter your age");
let city = prompt("Enter your city");
let js = prompt("Do you like JavaScript? (yes/no)");
age = Number(age);
let likesJS;
if (js.toLowerCase() === "yes") {
    likesJS = "likes";
} else {
    likesJS = "does not like";
}
let message = "Hello, " + name + "! You are " + age +
    " years old, from " + city +
    ". Attitude to JavaScript: " + likesJS + ".";
alert(message);