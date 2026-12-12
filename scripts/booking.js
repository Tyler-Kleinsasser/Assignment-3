/********* create variables *********/
// useful variables might be: the cost per day, the number of days selected, and elements on the screen that will be clicked or will need to be modified.
// Do any of these variables need to be initialized when the page is loaded?
// When do they need to be reset or updated?

let costPerDay = 35;
let numOfDaysSelected = 0;

const monday = document.getElementById("monday");
const tuesday = document.getElementById("tuesday");
const wednesday = document.getElementById("wednesday");
const thursday = document.getElementById("thursday");
const friday = document.getElementById("friday");

const fullDay = document.getElementById("full");
const halfDay = document.getElementById("half");
const calculatedCost = document.getElementById("calculated-cost");
const clearButton = document.getElementById("clear-button");

/********* colour change days of week *********/
// when the day buttons are clicked, we will apply the "clicked" class to that element, and update any other relevant variables. Then, we can recalculate the total cost.
// added challenge: don't update the dayCounter if the same day is clicked more than once. hint: .classList.contains() might be helpful here!

function selectDay(day) {
  if (!day.classList.contains("clicked")) {
    day.classList.add("clicked");
    numOfDaysSelected += 1;
  }
}

function clickMonday() {
  selectDay(monday);
  recalculate();
}
monday.addEventListener("click", clickMonday);

function clickTuesday() {
  selectDay(tuesday);
  recalculate();
}
tuesday.addEventListener("click", clickTuesday);

function clickWednesday() {
  selectDay(wednesday);
  recalculate();
}
wednesday.addEventListener("click", clickWednesday);

function clickThursday() {
  selectDay(thursday);
  recalculate();
}
thursday.addEventListener("click", clickThursday);

function clickFriday() {
  selectDay(friday);
  recalculate();
}
friday.addEventListener("click", clickFriday);

/********* clear days *********/
// when the clear-button is clicked, the "clicked" class is removed from all days, any other relevant variables are reset, and the calculated cost is set to 0.

function clearAllDays() {
  monday.classList.remove("clicked");
  tuesday.classList.remove("clicked");
  wednesday.classList.remove("clicked");
  thursday.classList.remove("clicked");
  friday.classList.remove("clicked");

  numOfDaysSelected = 0;
  recalculate();
}
clearButton.addEventListener("click", clearAllDays);

/********* change rate *********/
// when the half-day button is clicked, set the daily rate to $20, add the "clicked" class to the "half" element, remove it from the "full" element, and recalculate the total cost.

function selectHalfDay() {
  costPerDay = 20;
  halfDay.classList.add("clicked");
  fullDay.classList.remove("clicked");
  recalculate();
}
halfDay.addEventListener("click", selectHalfDay);

// when the full-day button is clicked, the daily rate is set back to $35, the clicked class is added to "full" and removed from "half", and the total cost is recalculated.

function selectFullDay() {
  costPerDay = 35;
  fullDay.classList.add("clicked");
  halfDay.classList.remove("clicked");
  recalculate();
}
fullDay.addEventListener("click", selectFullDay);

/********* calculate *********/
// when a calculation is needed, set the innerHTML of the calculated-cost element to the appropriate value

function recalculate() {
  calculatedCost.innerHTML = numOfDaysSelected * costPerDay;
}
