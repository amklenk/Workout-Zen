//targeted divs
var exerciseTitleEl = document.getElementById("title");
var exerciseDescriptionEl = document.getElementById("description");
var exerciseImageDivEl = document.getElementById("exercise-image");

//shows a message when the exercise cannot be loaded
var displayUnavailable = function () {
  exerciseTitleEl.innerHTML = "<h2 class='text-white'>Under Construction</h2>";
  exerciseDescriptionEl.innerHTML = "<p class='text-white'>Please try another exercise. Sorry for the inconvenience!</p>";
};

//fetches the exercise chosen on the index page (id in the url) and displays it
var exerciseData = function () {
  var exerciseId = Number(new URLSearchParams(window.location.search).get("id"));
  if (!exerciseId) {
    displayUnavailable();
    return;
  }

  fetchExercise(exerciseId)
    .then(function (exercise) {
      var titleEl = document.createElement("h2");
      titleEl.setAttribute("class", "text-white");
      titleEl.textContent = exercise.name;
      exerciseTitleEl.innerHTML = "";
      exerciseTitleEl.append(titleEl);

      //the api description is html (paragraphs and lists)
      exerciseDescriptionEl.innerHTML = exercise.description;
      exerciseDescriptionEl.setAttribute("class", "exercise-description text-white pb-1");

      var image = findExerciseImage(exercise.id);
      if (image) {
        var exerciseImg = document.createElement("img");
        exerciseImg.src = "./assets/images/exercise-images/" + image;
        exerciseImg.alt = exercise.name;
        exerciseImg.setAttribute("class", "pt-2");
        exerciseImageDivEl.append(exerciseImg);
      }
    })
    .catch(function (error) {
      console.error(error);
      displayUnavailable();
    });
};

exerciseData();
