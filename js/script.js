let container = document.getElementById("container");
console.log(container);

container.innerHTML = "<p>eeeeeeee</p> <button>sdfsdfsdf</button>";

const button = document.createElement("button");
console.log(button);
button.innerText = "Boton";
container.appendChild(button);
button.style.fontSize = "30px";

button.addEventListener("click", specialButton)

function specialButton() {
  button.classList.toggle("special");
}

// specialButton();

const parag = document.querySelector("#parag");
console.log(parag);

// parag.addEventListener("click", function () {
//   container.classList.toggle("special");
// })

parag.addEventListener("click", () => {
  container.classList.toggle("special");
})


