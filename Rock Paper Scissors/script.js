const YourScore = document.querySelector("#you")
const CompScore = document.querySelector("#ai")

const Rock = document.querySelector("#rock")
const Paper = document.querySelector("#paper")
const Scissors = document.querySelector("#scissors")

const Result = document.querySelector(".result")

const YourChoice = document.querySelector("#your-choice")
const CompChoice = document.querySelector("#ai-choice")

const Reset = document.querySelector(".reset")

Result.textContent = "Shoot!!"

let your_score = 0, comp_score = 0

Rock.addEventListener("click", () => Shoot("✊"))
Paper.addEventListener("click", () => Shoot("✋"))
Scissors.addEventListener("click", () => Shoot("✌️"))

Reset.addEventListener("click", function () {
    your_score = 0
    comp_score = 0
    YourScore.textContent = your_score.toString()
    CompScore.textContent = comp_score.toString()
    Result.textContent = "Shoot!!"
})

function Shoot(your_move){
    let moves = ["✊", "✋", "✌️"]
    let comp_move = moves[Math.floor(Math.random() * moves.length)]

    if(your_move == "✊" && comp_move == "✋"){
        Result.textContent = "You Lose"
        YourChoice.textContent = your_move
        CompChoice.textContent = comp_move
        comp_score++
    }else if(your_move == "✊" && comp_move == "✌️"){
        Result.textContent = "You Win"
        YourChoice.textContent = your_move
        CompChoice.textContent = comp_move
        your_score++
    }else if(your_move == "✋" && comp_move == "✌️"){
        Result.textContent = "You Lose"
        YourChoice.textContent = your_move
        CompChoice.textContent = comp_move
        comp_score++
    }else if(your_move == "✋" && comp_move == "✊"){
        Result.textContent = "You Win"
        YourChoice.textContent = your_move
        CompChoice.textContent = comp_move
        your_score++
    }else if(your_move == "✌️" && comp_move == "✊"){
        Result.textContent = "You Lose"
        YourChoice.textContent = your_move
        CompChoice.textContent = comp_move
        comp_score++
    }else if(your_move == "✌️" && comp_move == "✋"){
        Result.textContent = "You Win"
        YourChoice.textContent = your_move
        CompChoice.textContent = comp_move
        your_score++
    }else{
        Result.textContent = "It's A Tie"
        YourChoice.textContent = your_move
        CompChoice.textContent = comp_move
        your_score++
        comp_score++
    }

    YourScore.textContent = your_score.toString()
    CompScore.textContent = comp_score.toString()
}