let boxes = document.querySelectorAll('.box');
let turn = document.querySelector('.turn');
let startBtn = document.querySelector('.start');
let startPage = document.querySelector('.grid');
let gameCon = document.querySelector('.game-con');
let player1 = document.querySelector('#player1');
let player2 = document.querySelector('#player2');
let newGameBtn = document.querySelector('.new-game');

const ox = ['O' , 'X'];
let i = 0;

startBtn.addEventListener('click' , ()=>{
    startPage.style.display = "none";
    gameCon.style.display = "flex";
})


boxes.forEach(box => {
    box.addEventListener('click' , ()=>{
        var players = [player1.value , player2.value];
        if(box.textContent === ''){
            box.textContent = ox[i];
            i = (i + 1) % 2;
            turn.textContent = `${players[i]}'s Turn`;
        }
        if (winCheck()) {
            turn.textContent = `${players[(i + 1) % 2]} Wins!`;
        }
    })
})

newGameBtn.addEventListener('click' , ()=>{
    boxes.forEach(box => {
        box.textContent = '';
    })
    i = 0;
    turn.textContent = `will start with ${player1.value}'s Turn`;
})

const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

function winCheck() {
    for (let pattern of winPatterns) {
        let box1 = boxes[pattern[0]].textContent;
        let box2 = boxes[pattern[1]].textContent;
        let box3 = boxes[pattern[2]].textContent;
        if (box1 !== '' && box1 === box2 && box2 === box3) {
            return true;
        }
    }
    return false;
}