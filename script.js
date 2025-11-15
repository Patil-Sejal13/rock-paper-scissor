
let resultEl = document.getElementById("result");

function start(userChoice){
    console.log(userChoice);
    const choices = ["rock","paper","scissors"];

    let randomNum = Math.floor(Math.random() *3);
    let compChoices = choices[randomNum];
    // console.log(compChoices);


    let result = "";

    if(userChoice === compChoices){
       result = "Its a tie!!🤝"

     }else if(

        (userChoice === "rock" && compChoices === "scissors") ||
        (userChoice === "paper" && compChoices === "rock") ||
        (userChoice === "scissors" && compChoices === "paper" )

     ){
        result = `You Win!!🎉 ${userChoice} beats ${compChoices}`;

     }else{

         result = `You Lose!!😢 ${compChoices} beats ${userChoice}`;
     }

      resultEl.innerText = result;

}

