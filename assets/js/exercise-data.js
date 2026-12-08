//shared by index.html and exercises.html
//base url for the wger exercise api (exerciseinfo includes names and descriptions)
var exerciseInfoApi = "https://wger.de/api/v2/exerciseinfo/";
//wger language id for English
var englishLanguageId = 2;

//exercises shown for each muscle group: wger exercise id and local image file
var exerciseGroups = {
  abs: [
    { id: 167, image: "91.jpg" }, // Crunches
    { id: 458, image: "238.jpg" }, // Plank
    { id: 235, image: "303.jpg" }, // Flutter Kicks
  ],
  arms: [
    { id: 92, image: "81.jpg" }, // Biceps Curls With Dumbbell
    { id: 549, image: "386.jpg" }, // Seated Triceps Press
    { id: 454, image: "361.jpg" }, // Pike Push Ups
  ],
  legs: [
    { id: 984, image: "874.jpg" }, // Lunges
    { id: 1312, image: "111.jpg" }, // Bodyweight Squat
    { id: 983, image: "432.jpg" }, // High Knees
  ],
};

//fetches one exercise and returns its id plus English name and description
var fetchExercise = function (id) {
  return fetch(exerciseInfoApi + id + "/")
    .then(function (response) {
      if (!response.ok) {
        throw new Error("Exercise " + id + " request failed: " + response.status);
      }
      return response.json();
    })
    .then(function (data) {
      var english = data.translations.find(function (translation) {
        return translation.language === englishLanguageId;
      });
      if (!english) {
        throw new Error("Exercise " + id + " has no English translation");
      }
      return { id: data.id, name: english.name, description: english.description };
    });
};

//finds the local image file for an exercise id
var findExerciseImage = function (id) {
  for (var group in exerciseGroups) {
    var match = exerciseGroups[group].find(function (exercise) {
      return exercise.id === id;
    });
    if (match) {
      return match.image;
    }
  }
  return null;
};
