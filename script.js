var rock = document.getElementById("rock");
var scissors = document.getElementById("scissors");
var paper = document.getElementById("paper");
var score = document.getElementById("score");
var choices = document.getElementById("choices");
var roundC = document.getElementById("roundC");
var winner = document.getElementById("winner");

var rock2 = document.getElementById("rock2");
var scissors2 = document.getElementById("scissors2");
var paper2 = document.getElementById("paper2");

var playerScore = 0;
var compScore = 0; 
var playerChoice; 
var compChoice; 
var rounds = 0;

 rock.addEventListener("click", Clicked1);
  paper.addEventListener("click", Clicked2);
  scissors.addEventListener("click", Clicked3);


function Clicked1()
{
  playerChoice = 0; 
  Game(); 
}

function Clicked2()
{
  playerChoice = 1; 
  Game();
}

function Clicked3()
{
  playerChoice = 2; 
  Game(); 
}
  

function Game()
{
  console.log(playerChoice); 
  compChoice = Math.floor(Math.random() * 3);


 if (playerChoice == 0 && compChoice == 2)
      {
        playerScore = playerScore + 1; 
        choices.innerHTML = "Rock vs Scissors"
      }
      else if (playerChoice == 0 && compChoice == 1)
        {
          compScore = compScore + 1; 
          choices.innerHTML = "Rock vs Paper"
        }
      else if (playerChoice == 0 && compChoice == 0 )
        { 
          choices.innerHTML = "Rock vs Rock"
        }

      else if (playerChoice == 1 && compChoice == 0 )
        { 
          playerScore = playerScore + 1; 
          choices.innerHTML = "Paper vs Rock"
        }
      else if (playerChoice == 1 && compChoice == 2 )
        { 
          compScore = compScore + 1; 
          choices.innerHTML = "Paper vs Scissors"
        }
      else if (playerChoice == 1 && compChoice == 1 )
        { 
          choices.innerHTML = "Paper vs Paper"
        }
      else if (playerChoice == 2 && compChoice == 1)
        {
          playerScore = playerScore + 1; 
          choices.innerHTML = "Scissors vs Paper"
        }
      else if (playerChoice == 2 && compChoice == 0)
        {
          compScore = compScore + 1; 
          choices.innerHTML = "Scissors vs Rock"
        }
      else if (playerChoice == 2 && compChoice == 2 )
        { 
          choices.innerHTML = "Scissors vs Scissors"
        }

  score.innerHTML = "(" + playerScore + " , " + compScore + ")";
  rounds++;
  roundC.innerHTML = "Rounds : " + rounds;

  if (playerScore > compScore)
  {
    winner.innerHTML = "Winner : Player";
  }
  else if (playerScore < compScore)
  {
    winner.innerHTML = "Winner : Opponent";
  }
  else if (playerScore = compScore) 
  {
    winner.innerHTML = "Winer : Tie";
  }
  else 
  {
    winner.innerHTML = "Winner : ";
  }

}

