//Simple Calculator

let number = document.querySelectorAll(".num");
let inputBox = document.querySelector(".inputBox");
let operator = document.querySelectorAll(".opr");
let result = document.querySelector(".result");
let clear = document.querySelector(".clear");
let cut = document.querySelector(".cut");
let point = false;
let first_number = null;
let secondNumber = null;
let itsStart = true;
let choice;
let iterator = 10;
let iterator2 = 10;
let final = 0;
let oprSelected = false;
let temp = 0;

//backspace function
cut.addEventListener("click", () => {
  inputBox.value = inputBox.value.slice(0, -1);

  if (itsStart == true && oprSelected == false) {
    first_number /= 10;
    first_number = parseInt(first_number);
    console.log(first_number);
  }
  if (itsStart == false) {
    if ((secondNumber == 0 || secondNumber == null) && oprSelected == true) {
      choice = "";
      for (each of operator) {
        each.disabled = false;
      }
      itsStart = true;
      oprSelected = false;
      console.log(first_number);
    }

    if (oprSelected == true && secondNumber > 0) {
      secondNumber /= 10;
      secondNumber = parseInt(secondNumber);
      console.log(secondNumber);
    }
  }
});

// clear function
clear.addEventListener("click", () => {
  first_number = null;
  secondNumber = null;
  itsStart = true;
  for (each of operator) {
    each.disabled = false;
  }
  inputBox.value = "";
});

//for each numbers 
number.forEach((num) => {
  num.addEventListener("click", () => {
    if (itsStart == true) {
      first_number *= 10;
      first_number += parseInt(num.value);
      console.log(first_number);
      console.log(typeof first_number);
      inputBox.value += num.value;
    } else {
      secondNumber *= 10;
      secondNumber += parseInt(num.value);
      console.log(secondNumber);
      console.log(typeof secondNumber);
      inputBox.value += num.value;
    }
  });
});

//to select operator
operator.forEach((opr) => {
  opr.addEventListener("click", () => {
    oprSelected = true;
    choice = opr.value;
    console.log(typeof choice);
    itsStart = false;
    for (each of operator) {
      each.disabled = true;
    }
    inputBox.value += choice;
  });
});

//to show result
result.addEventListener("click", () => {
  for (each of operator) {
    each.disabled = false;
  }
  switch (choice) {
    case "+":
      final = first_number + secondNumber;
      break;
    case "-":
      final = first_number - secondNumber;
      break;
    case "*":
      final = first_number * secondNumber;
      break;
    case "/":
      final = first_number / secondNumber;
      break;
  }
  console.log(final);
  first_number = final;
  secondNumber = null;
  itsStart = true;
  oprSelected = false;
  inputBox.value = "";
  inputBox.value = final;
  console.log(inputBox.value);
});
