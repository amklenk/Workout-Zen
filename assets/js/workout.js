//variables
var muscleEl = document.querySelector("#target-btn");
var exerciseButtonsEl = document.querySelector("#exercise-buttons");
var exerciseListUlEl = document.querySelector(".exercise-list");
var favListEl = document.querySelector("#fav-list");

//this function handles the user clicking each muscle button
var buttonClickHandler = function (event) {
  var muscleGroup = event.target.getAttribute("data-language");
  if (exerciseGroups[muscleGroup]) {
    displayExercises(muscleGroup);
  }
};
//event listener for buttonClickHandler
exerciseButtonsEl.addEventListener("click", buttonClickHandler);

//this function fetches the exercises for a muscle group from the exercise api and displays them
var displayExercises = function (muscleGroup) {
  var exerciseRequests = exerciseGroups[muscleGroup].map(function (exercise) {
    return fetchExercise(exercise.id);
  });

  Promise.all(exerciseRequests)
    .then(function (exercises) {
      exerciseListUlEl.innerHTML = "";
      //display each exercise name
      for (var i = 0; i < exercises.length; i++) {
        var exerciseLiEl = document.createElement("li");
        //the exercise page reads the id from the url
        var anchor = document.createElement("a");
        anchor.href = "./exercises.html?id=" + exercises[i].id;
        anchor.textContent = exercises[i].name;
        //favourites function when user clicks the heart it saves the exercise as a favourite exercise and then displays it under
        var favBtn = document.createElement("button");
        favBtn.setAttribute("class", "heart-btn ml-5");
        favBtn.innerHTML = "<i class='fa-regular fa-heart'>" + "</i>";

        exerciseLiEl.append(anchor);
        exerciseLiEl.append(favBtn);
        exerciseLiEl.setAttribute("class", "exerciseList");
        exerciseListUlEl.appendChild(exerciseLiEl);
      }
    })
    .catch(function (error) {
      console.error(error);
      exerciseListUlEl.innerHTML = "";
      var errorLiEl = document.createElement("li");
      errorLiEl.textContent = "Sorry, exercises could not be loaded right now. Please try again later.";
      exerciseListUlEl.appendChild(errorLiEl);
    });
};

//jQuery on click to target each heart and save exercise name to favorites
$("body").on("click", ".heart-btn", function (e) {
//setting in local storage
  var exerciseFavoritesArray = JSON.parse(window.localStorage.getItem("exerciseFavoritesArray")) || [];
  var exerciseFav = $(this).siblings("a").text();
  if(!exerciseFavoritesArray.includes(exerciseFav)){
   exerciseFavoritesArray.push(exerciseFav);
  };
  localStorage.setItem("exerciseFavoritesArray", JSON.stringify(exerciseFavoritesArray));
  displayFavourites();
});



//function for displaying favourite list
var displayFavourites = function () {
  favListEl.innerHTML = "";
  var savedFavouritesArray = JSON.parse(localStorage.getItem("exerciseFavoritesArray")) || [];
//loop over local storage array
for (var i = 0; i < savedFavouritesArray.length; i++) {
  var favInfoDiv = document.createElement("div");
  favInfoDiv.innerHTML = savedFavouritesArray[i];
  favInfoDiv.setAttribute("class", "text-white ml-2.5");
     favListEl.appendChild(favInfoDiv)}
};

displayFavourites();

//event listener for clearing favorites list
$("body").on("click", ".clear-btn", function () {
  favListEl.innerHTML = "";
  localStorage.clear();
  });
