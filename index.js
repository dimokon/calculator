const display = document.getElementById("display");

function appendToDisplay(input) {
  display.value += input;
  let sound = new Audio("shutter.mp3");
    sound.play();
}

function clearDisplay() {
  display.value = "";
  let sound = new Audio("shutdown.mp3");
    sound.play();
}

function calculate() {
  try {
    display.value = eval(display.value);
    let sound = new Audio("wow.mp3");
    sound.play();
  } 
  catch (error) {
    display.value = "SON 💀";
    let sound = new Audio("anime-ahh.mp3");
    sound.play();
  }
}
