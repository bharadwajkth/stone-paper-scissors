var playerChoice = "";
var computerChoice = "";

var playerCount = 0;
var computerCount = 0;

var stoneImageSource = "./images/stone.png";
var paperImageSource = "./images/paper.png";
var scissorImageSource = "./images/scissor.png";

var playerImage = document.querySelector(".player img");
var computerImage = document.querySelector(".computer img");


document.querySelector(".btn1").onclick = function(){
  playRound("stone", stoneImageSource);

}
document.querySelector(".btn2").onclick = function(){
  playRound("paper", paperImageSource)
}
document.querySelector(".btn3").onclick = function(){
  playRound("scissor", scissorImageSource)
}


function playRound(choice, imageSource){
playerChoice = choice;
playerImage.setAttribute("src", imageSource);

computerSelection();

checkWinner();

checkGameOver();
}

function computerSelection() {
var choices = ["stone", "paper", "scissor"]
var randomNumber = Math.floor(Math.random() * 3);
console.log(randomNumber);

computerChoice = choices[randomNumber];

if (computerChoice === "stone"){
  computerImage.setAttribute("src", stoneImageSource);
} else if (computerChoice === "paper"){
  computerImage.setAttribute("src", paperImageSource);
} else {
    computerImage.setAttribute("src", scissorImageSource);

}
}

function checkWinner(){
  if (playerChoice === computerChoice){
    console.log("Draw");
    return;
  } else if((playerChoice === "stone" && computerChoice === "scissor") ||
        (playerChoice === "paper" && computerChoice === "stone") ||
        (playerChoice === "scissor" && computerChoice === "paper")) {
          playerCount++;
          document.querySelector(".playerPoints h3").textContent = playerCount;
          console.log("Player wins this round");
        }
    else {
      computerCount++;
      document.querySelector(".computerPoints h3").textContent = computerCount;
      console.log("Computer wins this round");
    }

    console.log("Player Score:", playerCount);
    console.log("Computer Score:", computerCount);
}

function checkGameOver(){
if (playerCount === 5) {

        document.querySelector("h1").textContent =
            "🎉 Player Won The Game!";

        disableButtons();
    }

    if (computerCount === 5) {

        document.querySelector("h1").textContent =
            "💻 Computer Won The Game!";

        disableButtons();
    }
}

function disableButtons(){
  document.querySelector(".btn1").disabled = true;
  document.querySelector(".btn2").disabled = true;
  document.querySelector(".btn3").disabled = true;
}