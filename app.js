let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true; //playerX, playerO
let count = 0; // track number of moves
let winnerFound = false; // track if winner exists

const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    count = 0;
    winnerFound = false;
    enableBoxes();
    msgContainer.classList.add("hide");
};

const oIcon = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="32" fill="none" stroke="#ffffff" stroke-width="12"/></svg>';
const xIcon = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="20" x2="80" y2="80" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/><line x1="80" y1="20" x2="20" y2="80" stroke="#ffffff" stroke-width="12" stroke-linecap="round"/></svg>';

boxes.forEach((box) => {
    box.addEventListener("click", () => {
    // console.log("box was clicked");
    count += 1;

    if(turnO) {
        box.innerHTML = oIcon;
        box.dataset.value = "O";
        box.style.backgroundColor = "#f4c542"; // yellow for O
        turnO = false;
    } else {
        box.innerHTML = xIcon;
        box.dataset.value = "X";
        box.style.backgroundColor = "#e74c3c"; // red for X
        turnO = true;
    }
    box.disabled = true;

    checkWinner();
    });
});

const showWinner = (winner) => {
    msg.innerText = `congrats, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes ();
};

const disableBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
    }
}

const enableBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.innerHTML = "";
        box.dataset.value = "";
        box.style.backgroundColor = "#ffffff";
    }
}

const checkWinner = () => {
    for(pattern of winPatterns) {
        // console.log(pattern[0], pattern[1], pattern[2]);        
        // console.log(
        //     boxes[pattern[0]].innerText,
        //     boxes[pattern[1]].innerText,
        //     boxes[pattern[2]].innerText
        // );

        let pos1Val = boxes[pattern[0]].dataset.value || "";
        let pos2Val = boxes[pattern[1]].dataset.value || "";
        let pos3Val = boxes[pattern[2]].dataset.value || "";

        if(pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                // console.log("winner", pos1Val);
                winnerFound = true;
                showWinner(pos1Val);
                return;
            }
        }
    }

    if(count === 9 && !winnerFound) {
        msg.innerText = "Game was a Draw!";
        msgContainer.classList.remove("hide");
        disableBoxes();
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);



