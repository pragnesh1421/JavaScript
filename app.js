let userscore=0;
let compscore=0;
let userscorepara = document.querySelector("#user-score")
let compscorepara = document.querySelector("#computer-score")
const choices = document.querySelectorAll(".choice")
const gamedraw = () => {
    console.log("Game was draw");
    mes.innerText= "Game was draw!try again!!"
    mes.style.backgroundColor = "blue"
}
let mes = document.querySelector("#msg");
const showwinner=(userwin,userchoice,compChoice) => {
    if(userwin){
        console.log("You winn!!")
        mes.innerText= `You Win!!your ${userchoice} beat ${compChoice}`;
        mes.style.backgroundColor = "green"
        userscore++;
        userscorepara.innerText = userscore;
    }else{
        console.log("You lose!!")
        mes.innerText= `You lose!!your ${compChoice} beat by ${userchoice}`;
        mes.style.backgroundColor = "red"
        compscore++;
        compscorepara.innerText = compscore;
    }
}

const gencomchoice = () => {
    const option = ["rock","paper","scissors"];
    const randomindx =Math.floor(Math.random() * 3);
    return option[randomindx];
} 
const playgame = (userchoice) =>{
    console.log(`You clicked! ${userchoice} `)

    const compChoice = gencomchoice();
    console.log(`computer clicked! ${compChoice}`);

    if(userchoice === compChoice){
        gamedraw();
    }
    else{
        let userwin = true
        if (userchoice === "rock"){
            //paper,scissor
            userwin = compChoice === "scissors" ? true:false;
        }else if (userchoice ==="paper"){
            //rock,scissor
            userwin = compChoice === "rock" ? true:false;
        }else{
            //rock,paper
            userwin = compChoice === "paper" ? true:false;
        }

        showwinner(userwin,userchoice,compChoice);     
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",() => {
        let userchoice = choice.getAttribute("id");
        playgame(userchoice);
    })
});