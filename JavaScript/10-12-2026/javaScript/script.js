const handleSubmit = () => {
  let name = document.getElementById("name").value;
  console.log(name);

  if (name.length <= 3) {
    event.preventDefault();
    document.getElementById("nameError").innerHTML =
      "<p>" + "Please enter a valid name" + "</p>";
  }
};
