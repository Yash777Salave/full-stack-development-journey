const nameValidation = () => {
  let name = document.getElementById("name-input").value;
  console.log(name);
  let count = 0;
  while (name[count] !== undefined) {
    count++;
  }
  console.log("name-count", count);

  if (count <= 3) {
    document.getElementById("error").innerHTML =
      "Name should be at least 3 charecter, No estimate generated";
  }
};
const numberValidation = () => {
  let number = document.getElementById("number-input").value;
  if (number <= 1000000000) {
    document.getElementById("error-number").innerHTML =
      "Invalid Mobile Number!!";
  } else if (number >= 9999999999) {
    document.getElementById("error-number").innerHTML =
      "Invalid Mobile Number!!";
  }
};

const textAreaValidation = () => {
  let description = document.getElementById("text-area").value;
  let count = 0;

  while (description[count] !== undefined) {
    count++;
  }
  console.log("count", count);
  if (count <= 0) {
    document.getElementById("error-textArea").innerHTML =
      "Please Add Something!!";
  }
};

const calculateEstimate = () => {
  let device_Type = document.getElementById("Device-Type").value;
  console.log("deviceType", device_Type);
  let serviceType = document.getElementById("Service-Type").value;
  console.log("serviceType", serviceType);
  let urgency = document.getElementById("Urgency").value;
  console.log("urgency", urgency);

  let estimateCost = 0;

  if (
    device_Type == "Printer" ||
    device_Type == "Hardware Repair" ||
    urgency == "Urgent"
  ) {
    estimateCost = 1500;
  }
  // console.log("estimateCost", estimateCost);
  if (
    serviceType == "Software Service" ||
    urgency == "Normal" ||
    device_Type == "Laptop"
  ) {
    estimateCost = 800;
  }
  console.log("estimateCost", estimateCost);
  let uName = document.getElementById("name-input").value;
  let mNumber = document.getElementById("number-input").value;
  let description = document.getElementById("text-area").value;
  document.getElementById("estimate").innerHTML =
    "<p class ='estimateHeading'>Estimate summary" +
    "</p>" +
    "<p> Customer Name: " +
    uName +
    "</p>" +
    "<p > Mobile NUmber: " +
    mNumber +
    "</p>" +
    "<p> Reported Problem: " +
    description +
    "</p>" +
    "<p> Device Type: " +
    device_Type +
    "</p>" +
    "<p> Urgency: " +
    urgency +
    "</p>" +
    "<p class ='finalCost'> Final Estimate : " +
    estimateCost +
    "</p>";
  document.getElementById("estimate").style.backgroundColor =
    "rgb(235, 178, 178)";
  document.getElementById("estimate").style.width = "60%";
  document.getElementById("estimate").style.margin = "50px auto";
  document.getElementById("estimate").style.padding = "10px";
  document.getElementById("estimate").style.borderRadius = "10px";
};

// const deviceTypes = (deviceType) => {
//   let device_Type = deviceType.value;
//   let devicePrice = 0;

//   if (device_Type == "Laptop" || device_Type == "Desktop") {
//     devicePrice += 1500;
//     // console.log("devicePrice", devicePrice);
//   } else if (device_Type == "Printer") {
//     devicePrice += 200;
//     // console.log("devicePrice", devicePrice);
//   }
//   return devicePrice;
// };
// const serviceTypes = (serviceType) => {
//   let service_Type = serviceType.value;
//   let serviceTypePrice = 0;
//   if (service_Type == "Hardware Repair") {
//     serviceTypePrice += 1500;
//     // console.log("serviceTypePrice", serviceTypePrice);
//   } else if (service_Type == "Software Service") {
//     serviceTypePrice += 800;
//     // console.log("serviceTypePrice", serviceTypePrice);
//   } else if (service_Type == "Basic Diagnosis") {
//     serviceTypePrice += 300;
//     // console.log("serviceTypePrice", serviceTypePrice)
//   } else if (service_Type == "Service Type") {
//     return;
//   }
//   return serviceTypePrice;
// };

// const UrgencyTypes = (UrgencyType) => {
//   let Urgency_Type = UrgencyType.value;
//   let UrgencyTypePrice = 0;
//   if (Urgency_Type == "Urgency") {
//     return;
//   } else if (Urgency_Type == "Normal") {
//     UrgencyTypePrice += 375;
//   } else if (Urgency_Type == "Urgent") {
//     UrgencyTypePrice += 275;
//   }
// };

const showRules = () => {
  document.getElementById("rules").innerHTML =
    "<p class ='estimateHeading'>Business Rules" +
    "<p>" +
    "• Basic Diagnosis: 300/- " +
    "</p>" +
    "<p>" +
    "• Software Service: 800/-" +
    "</p>" +
    "• Hardware Repair: 1,500/-" +
    "</p>" +
    "•  Urgent service: 25% of the selected service charge" +
    "</p>" +
    "• for Printer, add a 200/- handling charge" +
    "</p>";

  document.getElementById("rules").style.backgroundColor = "rgb(235, 178, 178)";
  document.getElementById("rules").style.width = "60%";
  document.getElementById("rules").style.margin = "50px auto";
  document.getElementById("rules").style.padding = "10px";
  document.getElementById("rules").style.borderRadius = "10px";
};

const handleCount = (key) => {
  let text = key.target.value;

  // console.log("key.target.value", text);
  let count = 1;
  while (text[count] !== undefined) {
    count++;
  }
  console.log("count", count);
  document.getElementById("liveCount").innerHTML = "<p>" + count + "</p>";
  document.getElementById("liveCount").style.height = "20px";
};
