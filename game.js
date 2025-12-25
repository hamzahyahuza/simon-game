// STEP 1: Game Variables
var buttonColours = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userClickedPattern = [];

// STEP 2: Start the game when 'A' is pressed
$(document).keydown(function (event) {
  if (event.key === "A" || event.key === "a") {
    nextSequence(); // Start the game
  }
});

// STEP 3: Generate a new sequence step
function nextSequence() {
  var randomNumber = Math.floor(Math.random() * 4);
  var randomChosenColour = buttonColours[randomNumber];

  gamePattern.push(randomChosenColour);

  flashButtonFade(randomChosenColour);   // Visual flash
  playSound(randomChosenColour);         // Play sound
  animatePress(randomChosenColour);      // Animate press
}

// STEP 4: Detect user button clicks
$(".btn").click(function () {
  var userChosenColour = $(this).attr("id");
  userClickedPattern.push(userChosenColour);

  playSound(userChosenColour);
  flashButtonFade(userChosenColour);
  animatePress(userChosenColour);

  console.log(userClickedPattern); // For debugging
});

// STEP 5: Animate the button when pressed
function animatePress(currentColour) {
  var button = $("." + currentColour);
  button.addClass("pressed");

  setTimeout(function () {
    button.removeClass("pressed");
  }, 100);
}

// STEP 6: Flash the button (used in sequence and clicks)
function flashButtonFade(buttonId) {
  $("#" + buttonId).fadeOut(100).fadeIn(100);
}

// STEP 7: Play the corresponding sound
function playSound(name) {
  const audio = new Audio(`sounds/${name}.mp3`);
  audio.play();
}




