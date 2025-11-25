'use strict';
let ageEntered = prompt("Enter your age");
if (ageEntered === null) {
    alert("Age not provided");
} else {
    if (ageEntered === "") {
        alert("Age not provided");
    } else {

        let age = Number(ageEntered);
        if (isNaN(age)) {
            alert("Incorrect age");
        } else {
            if (age < 18) {
                let adultPermission = confirm("You are under 18. Is there an adult with you who allows watching?");
                if (adultPermission) {
                    alert("Access allowed with adult permission.");
                } else {
                    alert("Access not allowed");
                }
            } else {
                alert("Access allowed. Enjoy the movie!");
            }
        }
    }

}