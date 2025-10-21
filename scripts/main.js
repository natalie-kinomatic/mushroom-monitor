let myButton = document.querySelector("button");

function setUserName() {
  const myName = prompt("Please enter your name.");
  localStorage.setItem("name", myName);
  myButton.textContent = `Mozilla is cool, ${myName}`;
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  const storedName = localStorage.getItem("name");
  myButton.textContent = `Mozilla is cool, ${storedName}`;
}

myButton.addEventListener("click", () => {
  setUserName();
});

// const myHeading = document.querySelector("h1");

// myHeading.addEventListener("click", () => {
//   const mySrc = myHeading.getAttribute("src");
//   if (myHeading.textContent = `Mushroom Environment Monitor`) {
//     myHeading.textContent = `kill myself`;
//   } else {
//     myHeading.textContent = `Mushroom Environment Monitor`;
//   }
// });