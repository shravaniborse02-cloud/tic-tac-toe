let boxes = document.querySelectorAll(".box");
let restBtn = document.querySelector("#reset-btn");
let winnewGameBtn = document.querySelector("#win-new-btn");
let drawnewGameBtn = document.querySelector("#draw-new-btn");

let winmsgContainer = document.querySelector(".win-msg-container");
let winmsg = document.querySelector("#win-msg");

let drawmsgContainer = document.querySelector(".draw-msg-container");
let drawmsg = document.querySelector("#draw-msg");

let startmsg = document.querySelector(".start");


//now track the Xplayer or Oplayer
let turnO = true; //if true=Oplayer if false=Xplayer

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetGame = () => {
    turnO = true;
    cnt = 0;
    enableBoxes();
    startmsg.classList.remove("hide");
    winmsgContainer.classList.add("hide");
    drawmsgContainer.classList.add("hide");
}

let cnt = 0;

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        startmsg.classList.add("hide");
        if (turnO === true) {
            //playerO
            box.innerText = "O";
            box.classList.remove("color-X");
            box.classList.add("color-O");
            turnO = false;
            cnt++;
        }
        else {
            //playerX
            box.innerText = "X";
            box.classList.remove("color-O");
            box.classList.add("color-X");
            turnO = true;
            cnt++;
        }
        box.disabled = true;

        checkWinner();
    })
})

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

const draw = () => {
    drawmsg.innerText = "It's a Draw!";
    drawmsgContainer.classList.remove("hide");
    disableBoxes();
}

const showWinner = (winner) => {
    winmsg.innerText = `Congratulations, Winner is ${winner}`;
    winmsgContainer.classList.remove("hide");
    disableBoxes();
}

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;
        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                showWinner(pos1Val);
                return;
            }
        }
    }
    if (cnt == 9) {
        draw();
    }
}

winnewGameBtn.addEventListener("click", resetGame);
drawnewGameBtn.addEventListener("click", resetGame);
restBtn.addEventListener("click", resetGame);