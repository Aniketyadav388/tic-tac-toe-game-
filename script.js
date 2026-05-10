const cells = document.querySelectorAll(".cell");

const statusText = document.getElementById("status");

const restartBtn = document.getElementById("restart");
const newGameBtn = document.getElementById("newGame");

const modeSelect = document.getElementById("mode");
const difficultySelect = document.getElementById("difficulty");

const xScoreText = document.getElementById("xScore");
const oScoreText = document.getElementById("oScore");

const muteBtn = document.getElementById("muteBtn");
const musicToggle = document.getElementById("musicToggle");

const musicVolume = document.getElementById("musicVolume");
const effectsVolume = document.getElementById("effectsVolume");

const themeSelect = document.getElementById("theme");

/* AUDIO */

const bgMusic = document.getElementById("bgMusic");

const clickSound = document.getElementById("clickSound");

const winSound = document.getElementById("winSound");

const drawSound = document.getElementById("drawSound");

const hoverSound = document.getElementById("hoverSound");

/* VARIABLES */

let board = ["","","","","","","","",""];

let currentPlayer = "X";

let gameRunning = true;

let xScore = 0;
let oScore = 0;

let muted = false;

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

/* START MUSIC */

document.body.addEventListener("click",()=>{

  bgMusic.play();

},{once:true});

/* CELLS */

cells.forEach(cell=>{

  cell.addEventListener("click",cellClicked);

  /* HOVER SOUND */

  cell.addEventListener("mouseenter",()=>{

    hoverSound.volume = effectsVolume.value;

    hoverSound.play();

  });

});

/* CELL CLICK */

function cellClicked(){

  const index = this.dataset.index;

  if(board[index] !== "" || !gameRunning){

    return;
  }

  playMove(index);

}

/* PLAY MOVE */

function playMove(index){

  board[index] = currentPlayer;

  cells[index].textContent = currentPlayer;

  /* SOUND */

  clickSound.volume = effectsVolume.value;

  clickSound.play();

  checkWinner();

  if(
    modeSelect.value === "computer" &&
    currentPlayer === "O" &&
    gameRunning
  ){

    setTimeout(computerMove,500);

  }

}

/* CHANGE PLAYER */

function changePlayer(){

  currentPlayer =
  currentPlayer === "X" ? "O" : "X";

  statusText.textContent =
  `Player ${currentPlayer} Turn`;

}

/* CHECK WINNER */

function checkWinner(){

  let roundWon = false;

  for(let i=0;i<winPatterns.length;i++){

    const pattern = winPatterns[i];

    const a = board[pattern[0]];
    const b = board[pattern[1]];
    const c = board[pattern[2]];

    if(a === "" || b === "" || c === ""){

      continue;
    }

    if(a === b && b === c){

      roundWon = true;

      pattern.forEach(index=>{

        cells[index].classList.add("win");

      });

      break;
    }

  }

  if(roundWon){

    statusText.textContent =
    `🎉 Player ${currentPlayer} Wins`;

    winSound.volume = effectsVolume.value;

    winSound.play();

    if(currentPlayer === "X"){

      xScore++;

      xScoreText.textContent = xScore;

    }else{

      oScore++;

      oScoreText.textContent = oScore;

    }

    gameRunning = false;

    return;

  }

  /* DRAW */

  if(!board.includes("")){

    statusText.textContent = "🤝 Match Draw";

    drawSound.volume = effectsVolume.value;

    drawSound.play();

    gameRunning = false;

    return;
  }

  changePlayer();

}

/* COMPUTER MOVE */

function computerMove(){

  let emptyCells = [];

  board.forEach((cell,index)=>{

    if(cell === ""){

      emptyCells.push(index);

    }

  });

  let move;

  if(difficultySelect.value === "easy"){

    move =
    emptyCells[Math.floor(Math.random()*emptyCells.length)];

  }else{

    move = bestMove();

  }

  playMove(move);

}

/* HARD AI */

function bestMove(){

  /* WIN */

  for(let pattern of winPatterns){

    let values =
    pattern.map(index=>board[index]);

    if(
      values.filter(v=>v==="O").length === 2 &&
      values.includes("")
    ){

      return pattern[values.indexOf("")];

    }

  }

  /* BLOCK */

  for(let pattern of winPatterns){

    let values =
    pattern.map(index=>board[index]);

    if(
      values.filter(v=>v==="X").length === 2 &&
      values.includes("")
    ){

      return pattern[values.indexOf("")];

    }

  }

  let empty = board
  .map((v,i)=>v === "" ? i : null)
  .filter(v=>v !== null);

  return empty[Math.floor(Math.random()*empty.length)];

}

/* RESTART */

restartBtn.addEventListener("click",restartGame);

function restartGame(){

  board = ["","","","","","","","",""];

  currentPlayer = "X";

  gameRunning = true;

  statusText.textContent =
  "Player X Turn";

  cells.forEach(cell=>{

    cell.textContent = "";

    cell.classList.remove("win");

  });

}

/* NEW MATCH */

newGameBtn.addEventListener("click",()=>{

  xScore = 0;
  oScore = 0;

  xScoreText.textContent = 0;
  oScoreText.textContent = 0;

  restartGame();

});

/* THEME */

themeSelect.addEventListener("change",()=>{

  document.body.className = "";

  if(themeSelect.value === "light"){

    document.body.classList.add("light");

  }

  if(themeSelect.value === "neon"){

    document.body.classList.add("neon");

  }

});

/* MUTE */

muteBtn.addEventListener("click",()=>{

  muted = !muted;

  clickSound.muted = muted;
  winSound.muted = muted;
  drawSound.muted = muted;
  hoverSound.muted = muted;
  bgMusic.muted = muted;

  muteBtn.textContent =
  muted ? "🔊 Unmute" : "🔇 Mute";

});

/* MUSIC TOGGLE */

musicToggle.addEventListener("click",()=>{

  if(bgMusic.paused){

    bgMusic.play();

    musicToggle.textContent =
    "🎵 Music OFF";

  }else{

    bgMusic.pause();

    musicToggle.textContent =
    "🎵 Music ON";

  }

});

/* MUSIC VOLUME */

musicVolume.addEventListener("input",()=>{

  bgMusic.volume = musicVolume.value;

});

/* EFFECT VOLUME */

effectsVolume.addEventListener("input",()=>{

  clickSound.volume = effectsVolume.value;

  winSound.volume = effectsVolume.value;

  drawSound.volume = effectsVolume.value;

  hoverSound.volume = effectsVolume.value;

});

/* KEYBOARD */

document.addEventListener("keydown",(e)=>{

  let key = parseInt(e.key);

  if(key >=1 && key <=9){

    let index = key - 1;

    if(board[index] === "" && gameRunning){

      playMove(index);

    }

  }

});