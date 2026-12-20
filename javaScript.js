let RohitScore = 0;
let UserScore = 0;

const select = document.querySelectorAll(".effect");

const myChoice = () => {

    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * 3);
    return options[randIdx];
    // rock, paper, scissors
};

const UserScorepara = document.querySelector("#user-score");
const CompScorepara = document.querySelector("#comp-score");

const msg = document.querySelector("#change");



const drawGame = (choice) => {
    console.log("Game was draw");
    msg.innerText = `Game was draw! You both chose same`;
    msg.style.backgroundColor = "orange";
    msg.style.color = "black";  
};



const Showinner = (userWin, UserChoice, compChoice) => {
    if(userWin) {
        console.log("You Win");
        msg.innerText = "You Win" ;
        msg.style.backgroundColor = "green";
        msg.style.color = "black";
        UserScore++;
        UserScorepara.innerText = UserScore;
    }
    else{
        console.log("You Lose");
        msg.innerText = "You Lose";
        msg.style.backgroundColor = "Red";
        msg.style.color = "black";
        RohitScore++;
        CompScorepara.innerText = RohitScore;
    }
};

const playGame = (UserChoice) => {
     console.log("user choice = ",UserChoice);
     //Generate computer choice
     const compChoice = myChoice();
     console.log("Computer Choice = ", compChoice);

     if(UserChoice === compChoice)
        drawGame();
    else {
        let userWin = true;
        if(UserChoice === "rock"){
            //Scissors, paper
            userWin = (compChoice === "paper") ? false : true;
        }
        else if(UserChoice === "paper"){
            //rock, scissors
            userWin = (compChoice === "Scissors") ? false : true;
        }
        else{
            //rock, paper
            userWin = (compChoice === "rock") ? false : true;
        }
        Showinner(userWin);
    }

};
select.forEach((effect) => {
    effect.addEventListener("click", () => {
        const UserChoice = effect.getAttribute("id");
        // console.log("Choice has been choosen", UserChoice);
        playGame(UserChoice); 
    });
});