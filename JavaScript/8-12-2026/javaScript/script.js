const printInfo = () => {
  let name = document.getElementById("name").value;
  console.log(name);
  let gender = document.getElementById("gender").value;
  console.log(gender);
  document.getElementById("displayBoard").innerHTML =
    "<div class = 'container'><p>" +
    name +
    "</p>" +
    "<p>" +
    gender +
    "</p> </div>";

  if (gender == "M") {
    document.getElementById("displayBoard").style.background = "blue";
    document.getElementById("displayBoard").style.color = "white";
  } else if (gender == "F") {
    document.getElementById("displayBoard").style.background = "Pink";
    document.getElementById("displayBoard").style.color = "black";
  }
};

const changeFont = (font) => {
  let fontValue = document.getElementById("fonts").value;
  console.log(fontValue);
  document.getElementById("displayBoard").style.fontFamily = fontValue;
};

const changeBorder = () => {
  let borderWidth = document.getElementById("borders").value;
  console.log(borderWidth);
  document.getElementById("displayBoard").style.border = borderWidth;
};

const onChangePadding = () => {
  let paddingRange = document.getElementById("paddingRange").value;
  console.log(paddingRange);
  document.getElementById("displayBoard").style.padding = paddingRange + "px";
};
const onChangeBorder = () => {
  let borderWidth = document.getElementById("borderWidth").value;
  console.log(borderWidth);
  document.getElementById("displayBoard").style.borderRadius =
    borderWidth + "px";
};
