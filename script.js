let colordefaut = document.getElementById("color-box");
let btn = document.getElementById("change-color-btn");

document.addEventListener("DOMContentLoaded", getRandomColor);

function getRandomColor() {
  let randomColor =
    "#" + Math.floor(Math.random() * 16777215).toString(16);

  colordefaut.style.backgroundColor = randomColor;
}

btn.addEventListener("click", getRandomColor);