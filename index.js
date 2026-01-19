let homeScore = document.getElementById("home-Score")
let guestScore = document.getElementById("guest-Score")

let scoreH = 0
let scoreG = 0

function addHome(points) {
  scoreH += points
  homeScore.textContent = scoreH
}

function addGuest(points) {
  scoreG += points
  guestScore.textContent = scoreG
}

function resetScore(){
  scoreH=0
  scoreG=0
  homeScore.textContent=scoreH
  guestScore.textContent=scoreG
}