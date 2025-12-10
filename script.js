const searchBox = document.getElementById("searchBox");
const resultsDiv = document.getElementById("results");
const recentDiv   = document.getElementById("recent");

// show recent searches
let recent = JSON.parse(localStorage.getItem("recent")) || [];


function showRecent() {
  recentDiv.innerHTML = `<h4>Recent Searches</h4>`
  recent.forEach(item => {
    recentDiv.innerHTML += `<div onclick="showPopup('${item}')">${item}</div>`
  });
}
showRecent();


searchBox.addEventListener("keyup", function () {
  const text = searchBox.value.toLowerCase();
  resultsDiv.innerHTML = "";

  const matches = campusData.filter(item => item.name.toLowerCase().includes(text));

  matches.forEach(item => {
    resultsDiv.innerHTML += `<div onclick="showPopup('${item.name}')">${item.name}</div>`
  });
});


function showPopup(name) {
  const item = campusData.find(x => x.name === name);
  document.getElementById("popupText").innerHTML =
    `${item.name} <br> Location: ${item.location}`;
  document.getElementById("popup").style.display = "block";
  
  // store recent
  if(!recent.includes(name)) {
    recent.push(name);
    localStorage.setItem("recent", JSON.stringify(recent));
  }
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}
