console.log("Content script loaded on:", window.location.href);

const button = document.createElement("button");
button.innerText = "Save Lead";
button.style.position = "fixed";
button.style.bottom = "20px";
button.style.right = "20px";
button.style.padding = "10px 20px";
button.style.backgroundColor = "green";
button.style.color = "white";
button.style.border = "none";
button.style.borderRadius = "8px";
button.style.cursor = "pointer";
button.style.zIndex = "9999";

document.body.appendChild(button);

button.addEventListener("click", () => {
  alert("Lead saved: " + window.location.href);
});
