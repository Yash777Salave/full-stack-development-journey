age = 20;
gender = "male";
// console.log(age >18 && gender=="female")
console.log(age > 18 || gender == "female");

// && =>It check both the condition and returns true, only if both the conditions are true ,
// || => It checks both the conditions and return true if one of them is true

// get 3 numbers from users and find the largest among them
// if-else ladder

// no1=parseFloat(prompt("Enter no1 "))
// no2=parseFloat(prompt("Enter no2 "))
// no3=parseFloat(prompt("Enter no3 "))

// if(no1>no2 && no1>no3){
//     console.log("No1 is greater");
// }else if(no2>no1 && no2>no3){
//     console.log("No2 is greater");
// }else{
//     console.log("No3 is greater");
// }
// if-else ladder

// Nested if-else
// Get the user's age from the user and checks whether it is greater than 18,
//  if yes then get it's adhaar card and validate it with 1122334411 if matched ask about pan card and validate it wil abcd1234
// if this also gets matched notify the user can access the bank account or else not.
//  if the conditions are returning false provide the necessary notifications to it

var storedAdhaar = 1122334411;
var storedPAN = "abcd1234";

var uage = parseInt(prompt("Enter your age "));

if (uage > 18) {
  var uadhar = parseInt(prompt("Enter you adhaar no"));

  if (uadhar == storedAdhaar) {
    var upan = prompt("Enter you pan");
    if (upan == storedPAN) {
      console.log("You can access the bank account");
    } else {
      console.log("PAN is invalid");
    }
  } else {
    console.log("Adhar is invalid");
  }
} else {
  console.log("You are underage");
}
