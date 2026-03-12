let userScore=0;
let computerScore=0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const computerscorepara = document.querySelector("#computer-score");


const gencomputerchoice = () =>{
    const options = ["rock","paper","scissors"];
    const ranidx = Math.floor(Math.random()*3);
    return options[ranidx];
 

}

const drawgame = (userchoice) => {
    console.log("the game was draw");
    msg.innerText = `game is draw ${userchoice} ` ;
    msg.style.backgroundColor="#D58936";

}

const showwinner = (userwin,userchoice,computerchoice) =>{
    if(userwin){
        userScore++;
        userscorepara.innerText = userScore;
        console.log("congo you win!!!");
        msg.innerText= `you win! :) ${userchoice} beats ${computerchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        computerScore++;
        computerscorepara.innerText= computerScore;
        console.log("you lost :(");
        msg.innerText = `you lost :( ${computerchoice} beats ${userchoice}`;
        msg.style.backgroundColor="red";
    }

}

const playgame = (userchoice) => {
    console.log("userchoice = ",userchoice);
    const computerchoice = gencomputerchoice();
    console.log("computer choice = ",computerchoice);

    if(userchoice==computerchoice){
        drawgame(userchoice);
    }
    else{
        let userwin = true;
        if(userchoice==="rock"){
        userwin = computerchoice === "paper" ? false : true;}
        else if(userchoice=="paper")
            userwin=computerchoice==="scissors"? false:true;
        else
            userwin=computerchoice==="rock"?false:true;


        showwinner(userwin,userchoice,computerchoice);
    }
    
    
}

choices.forEach((choice) =>{
    choice.addEventListener("click",() =>{
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
});
});