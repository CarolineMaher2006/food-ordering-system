let cells= document.getElementsByClassName("Cell");
cells = [...cells];
const statusText=document.getElementById("status");
let playerScore=0;
let BotScore=0;
let DrawsScore=0;
const winPatterns=[
    [0,1,2],[3,4,5],[6,7,8],
    [0,4,8],[2,4,6],
    [0,3,6],[1,4,7],[2,5,8]
];

cells.forEach(cell => {
cell.addEventListener("click", ()=>{
    console.log('iam clicked');
if(cell.innerHTML!=="")return;
cell.innerHTML='<img src="Assets/Images/X.jpg" alt="X" width="100px" height="100px" class="icon">';
cell.dataset.player = "X";
if(checkWinner("X")){
    playerScore++;
    updateScore();
    statusText.innerHTML="You Win !";
    disableboard();
    return;
}

if (checkDraw())
{
    DrawsScore++;
    updateScore();
     statusText.innerHTML="Draw !";
      disableboard();
     return;
}


botMove();
});

});




function botMove()
{
    let emptyCells=[];
    cells.forEach(cell=>{
        if(cell.innerHTML==="")
        {
            emptyCells.push(cell);
        }
    });
if(emptyCells.length===0)return;
let randomCell=emptyCells[Math.floor(Math.random()*emptyCells.length)];

randomCell.innerHTML='<img src="Assets/Images/O.jpg" alt="O" width="80px" height="80px"  class="icon">';
randomCell.dataset.player = "O";

    if(checkWinner("O")){
    BotScore++;
    updateScore();
    statusText.innerHTML="BOT Win !";
    disableboard();
    return;
}
 if (checkDraw())
{
    DrawsScore++;
    updateScore();
     statusText.innerHTML="Draw !";
      disableboard();
     return;
}

}

function checkWinner(player){
    return winPatterns.some(pattern =>{
        return pattern.every(index=>{
             return cells[index].dataset.player === player;
        });
    });
}
// the same function but anthor code style
// function checkWinner(player){

//     for(let pattern of winPatterns){

//         let isWinner = true;

//         for(let index of pattern){

//             if(cells[index].innerHTML !== player){
//                 isWinner = false;
//                 break;
//             }
//         }

//         if(isWinner){
//             return true;
//         }
//     }

//     return false;
// }

function checkDraw()
{
    return[...cells].every(cell =>{return cell.innerHTML!==""});
}

function disableboard()
{
    cells.forEach(cell =>{cell.disabled=true});
}

function newGame()
{
    cells.forEach(cell => {
        cell.innerHTML="";
        cell.dataset.player="";
        cell.disabled=false;
    });
    statusText.innerHTML="Your Turn";
}

function updateScore()
{
   var playerScoreSpan = document.getElementById("Player-Score");
   playerScoreSpan.innerHTML=playerScore;
   var playerScoreSpan = document.getElementById("Bot-Score");
   playerScoreSpan.innerHTML=BotScore;
   var playerScoreSpan = document.getElementById("Draws-Score");
   playerScoreSpan.innerHTML=DrawsScore;
}