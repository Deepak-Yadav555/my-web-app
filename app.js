let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll('.Choice');
const msg = document.querySelector('#msg');

const generateCompChoice = () => {
    const options = ['rock', 'paper', 'scissor'];
    const randidx = Math.floor(Math.random() * 3);
    return options[randidx];
}
const userscore = document.querySelector('#user-score');
const computerscore = document.querySelector('#computer-score');
 const drawGame = () => {
    
    msg.innerText = "Game was draw. Try again";
    msg.style.backgroundColor = "#081b31";

 }
 const showwinnerr = (userwin, userchoice, compchoice) => {
    if(userwin){
        userScore++;
        userscore.innerText = userScore;
        msg.innerText = `You win! you ${userchoice} beats ${compchoice}`;
        
        msg.style.backgroundColor = "green";
    } else {
        computerScore++;
        computerscore.innerText = computerScore;
        
        msg.innerText = `Computer lost! ${compchoice} beats your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
}
const playgame = (userchoice) => {
    console.log("user choice  = ", userchoice);
    const compchoice = generateCompChoice();
    console.log("compu choice = ", compchoice);

    if(userchoice === compchoice){
        drawGame();
    }else userwin = true;
    if(userchoice === 'rock'){   
         userwin =compchoice === "paper" ?     false : true;
    }else if(userchoice === 'paper'){
        userwin = compchoice === "scissor" ? false : true;
    } else if(userchoice === 'scissor'){
        userwin = compchoice === "rock" ? false : true;
    }
    showwinnerr(userwin, userchoice, compchoice);
}

choices.forEach(choice => {
    // console.log(choice);
    choice.addEventListener('click', () => {
        const userchoice =  choice.getAttribute('id');
        
        playgame(userchoice);
        

    });
});        

