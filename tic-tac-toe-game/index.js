let boxes = document.querySelectorAll(".box")
// console.log(boxes)
boxes.forEach((box) =>{
    // console.log(box)
    box.addEventListener("click" , () => {
        // const userChoice = box.getAttribute("id")
        // console.log("This box was clicked", box)
        if(turnO){
            box.innerText = "O";
            box.style.color = "blue"
            turnO = false;
        }else {
            box.innerText = "X";
            box.style.color = "red";
            turnO = true;
        }
        box.disabled = true
        count++;
        checkWinner();
    })
})

let turnO = true;
const winPattern = [
    [0,1,2], [0,3,6], [0,4,8],
    [1,4,7], [2,4,6], [2,5,8],
    [3,4,5], [6,7,8]
]

const checkWinner = () => {
    for(let pattern of winPattern){
        let pos1Val1 = boxes[pattern[0]].innerText; 
        let pos2Val1 = boxes[pattern[1]].innerText; 
        let pos3Val1 = boxes[pattern[2]].innerText;

        if(pos1Val1 != "" && pos2Val1 != "" && pos3Val1 != ""){
            if(pos1Val1 === pos2Val1 && pos2Val1 === pos3Val1){
                // console.log("Winner ", pos1Val1);

                showWinner(pos1Val1);
            }
        }
    }
    if (count === 9 && winner == false) {
        gameDraw();
    }
}

let resetBtn = document.querySelector("#reset-btn")
let newBtn = document.querySelector("#new-btn")
let msgBox = document.querySelector(".msg-box")
let msg =  document.querySelector("#msg")
let count = 0;

const showWinner = (winner) => {
    msg.innerText = `✨Hurrayyy, Winner is '${winner}' 🎉`
    msgBox.classList.remove("hide");
    disableBtn();
}

const disableBtn = () => {
    for(let box of boxes){
        box.disabled = true
    }
}
const enableBtn = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}

const resetGame = () => {
    count = 0
    turnO = true;
    enableBtn();
    msgBox.classList.add("hide");
}

const gameDraw = () => {
    msg.innerText = "Game was Draw, Click reset/new to play game again"
    msgBox.classList.remove("hide")
}

// const changeClr = () => {
//     if(box.innerText === "O"){
//         box.style.color = "blue"
//     }else {
//         box.style.color = "red";
//     }
// }


newBtn.addEventListener("click", resetGame)
resetBtn.addEventListener("click", resetGame)