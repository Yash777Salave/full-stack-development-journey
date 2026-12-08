// Get the user's age from the user and checks whether it is greater than 18,
//  if yes then get it's adhaar card and validate it with 1122334411 if matched ask about pan card and validate it wil abcd1234
// if this also gets matched notify the user can access the bank account or else not.
//  if the conditions are returning false provide the necessary notifications to it

let userAge = parseFloat(prompt("Enter your Age"));
let adhaarNo = 123456;
let panNo = "abc123";
if (userAge >= 18) {
  let uAdhaar = parseFloat(prompt("Enter Adhaar no"));
  if (uAdhaar === 123456) {
    let uPan = prompt("Enter your pan card");
    if (uPan === "abc123") {
      alert("You can access Bank Account");
    } else {
      alert("Pan Card is not matched");
    }
  } else {
    alert("Adhar card is not matched");
  }
} else {
  alert("you are under Age");
}
