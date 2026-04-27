export function initActions() {
  let actions = JSON.parse(localStorage.getItem("actions")) || [];

  const counter = document.getElementById("counter");
  const message = document.getElementById("message");

  if (counter) {
    counter.innerText = actions.length;
  }

  window.takeAction = function (action) {
    actions.push(action);
    localStorage.setItem("actions", JSON.stringify(actions));

    if (message) {
      message.innerText = "✅ You chose: " + action;
    }

    if (counter) {
      counter.innerText = actions.length;
    }
  };
}
