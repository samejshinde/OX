let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset-btn");
let msgContainer = document.querySelector(".msg-container")
let newBtn = document.querySelector(".new-btn")
let msg = document.querySelector("#msg")

let count = 0;
let turnO = true;

let winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

const resetGame = () => {
    turnO = true;
    enableBox();
    msgContainer.classList.add("hide")
    count = 0;
}


boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turnO) {
            box.innerText = "O";
            box.style.color = "green";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "red";
            turnO = true;
        }
        box.disabled = true
        checkWinner();
    })
})

const disableBox = () => {
    for (box of boxes) {
        box.disabled = true;
    }
}

const enableBox = () => {
    for (box of boxes) {
        box.disabled = false;
        box.innerText = ""
    }
}

const showWinner = (winner) => {
    msg.innerText = `cograduulation winner is ${winner}`
    msgContainer.classList.remove("hide")
    disableBox();
    count = 0;
}

const showDraw = () => {
    msg.innerText = `Game is Draw`
    msgContainer.classList.remove("hide")
    disableBox();
    count = 0;
}

const checkWinner = () => {
    count++;
    for (pattern of winningPatterns) {
        let pat1Value = boxes[pattern[0]].innerText;
        let pat2Value = boxes[pattern[1]].innerText;
        let pa3Value = boxes[pattern[2]].innerText;

        if (pat1Value != "" && pat2Value != "" && pa3Value != "") {
            if (pat1Value === pat2Value && pat2Value === pa3Value) {
                showWinner(pa3Value);
            } else if (count == 9) {
                showDraw();
            }
        }

    }
}

reset.addEventListener("click", resetGame)
newBtn.addEventListener("click", resetGame)