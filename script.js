const checkbox = document.querySelectorAll(".custom-checkbox");
const allInputFields = document.querySelectorAll(".goal-input");
const error = document.querySelector(".error-label");
const progressBar = document.querySelector(".progress-bar");
const progressValue = document.querySelector(".progress-value");
const progressValueText = document.querySelector(".progress-value-text");
const progressLabel = document.querySelector(".progress-label");

const allGoals = JSON.parse(localStorage.getItem("allGoals")) || {};
let completedGoalsCount = Object.values(allGoals).filter(
  (goal) => goal.completed
).length;
const allQuotes = [
  "Raise the bar by completing your goals!",
  "well begun is half done!",
  "just a step away, keep going",
  "wow! you just completed all the goals, time for chill",
  "wow! you just completed all the goals, time for chill",
];

// br

// br
progressValue.style.width = `${
  (completedGoalsCount / allInputFields.length) * 100
}%`;

// br
progressValueText.innerText = `${completedGoalsCount}/${allInputFields.length} completed`;

// br
checkbox.forEach((checkbox) => {
  checkbox.addEventListener("click", (e) => {
    const allGoalAdded = [...allInputFields].every(function (input) {
      // console.log(input.value);
      return input.value;
    });
    // console.log(allGoalAdded);

    if (allGoalAdded) {
      checkbox.parentElement.classList.toggle("completed");
      const inputId = checkbox.nextElementSibling.id;
      allGoals[inputId].completed = !allGoals[inputId].completed;
      completedGoalsCount = Object.values(allGoals).filter(
        (goal) => goal.completed
      ).length;
      // br
      progressLabel.innerText = allQuotes[completedGoalsCount];
      // br
      progressValue.style.width = `${
        (completedGoalsCount / allInputFields.length) * 100
      }%`;
      // br
      progressValueText.innerText = `${completedGoalsCount}/${allInputFields.length} completed`;
      localStorage.setItem("allGoals", JSON.stringify(allGoals));
    } else {
      error.parentElement.classList.add("show-error");
    }
  });
});

allInputFields.forEach((input) => {
  // console.log(allGoals[input.id]);

  if (allGoals[input.id]) {
    input.value = allGoals[input.id].goalName;
    if (allGoals[input.id].completed) {
      input.parentElement.classList.add("completed");
    }
  }

  input.addEventListener("focus", () => {
    error.parentElement.classList.remove("show-error");
  });

  input.addEventListener("input", () => {
    if (allGoals[input.id] && allGoals[input.id].completed) {
      input.value = allGoals[input.id].goalName;
      return;
    }

    allGoals[input.id] = {
      goalName: input.value,
      completed: false,
    };
    localStorage.setItem("allGoals", JSON.stringify(allGoals));
    console.log(allGoals);
  });
});
