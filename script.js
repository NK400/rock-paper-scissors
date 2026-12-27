const savedData = localStorage.getItem("gameScore");

const gameScore = savedData ? JSON.parse(savedData) : [{
  wins: 0,
  ties: 0,
  losses: 0,
  matches: []
}];

const maxScore = 3;
let currentGameIndex = gameScore.length - 1;

updateScoreboard();

updateGameHistory();

document.querySelector('.js-rock-button')
  .addEventListener('click', () => {
    playGame('Rock');
});

document.querySelector('.js-paper-button')
  .addEventListener('click', () => {
    playGame('Paper');
});

document.querySelector('.js-scissors-button')
  .addEventListener('click', () => {
    playGame('Scissors');
});

document.querySelector('.js-restart-button')
  .addEventListener('click', () => {
    resetScore();
});

document.getElementById('historyTableBody')
  .addEventListener('click', (event) => {
    const row = event.target.closest('tr'); 
    // console.log(event.target);
    // console.log(row);
    //  console.log(row.dataset);
    // console.log(row.dataset.index);
    if (!row) return;

    viewGameDetails(Number(row.dataset.index));
});


function updateScoreboard() {

  document.getElementById('wins').textContent = gameScore[currentGameIndex].wins;
  document.getElementById('ties').textContent = gameScore[currentGameIndex].ties;
  document.getElementById('losses').textContent = gameScore[currentGameIndex].losses;
}

function playGame(playerMove) {

  let computerMove = '';
  const random = Math.random();
  if (random < 1/3){
    computerMove = 'Rock';
  }
  else if (random >= 1/3 && random < 2/3) {
    computerMove = 'Paper';
  }
  else if (random >= 2/3 && random <= 1){
    computerMove = 'Scissors';
  }

  let result = '';
  if(playerMove === computerMove) {
    result = 'Tied';
  }
  else if (
  (playerMove === 'Rock' && computerMove === 'Scissors') ||
  (playerMove === 'Paper' && computerMove === 'Rock') ||
  (playerMove === 'Scissors' && computerMove === 'Paper')
  ) {
    result = 'Win';
  }
  else {
    result = 'Lose';
  }

  gameScore[currentGameIndex].matches.push({ //using shorthand
    playerMove, 
    computerMove,
    result
  });

  //Updating score
  if(result === 'Win') {
    gameScore[currentGameIndex].wins++;
  }
  else if(result === 'Tied') {
    gameScore[currentGameIndex].ties++;
  }
  else if (result === 'Lose'){
    gameScore[currentGameIndex].losses++;
  }

  
  //End game

  // const matchNumber = gameScore[currentGameIndex].matches.length;

  if(
    gameScore[currentGameIndex].wins === maxScore || 
    gameScore[currentGameIndex].losses === maxScore || 
    gameScore[currentGameIndex].matches.length  === 10
  ) {
    gameScore.push({
      wins: 0,
      ties: 0,
      losses: 0,
      matches: []
    }); 

    
    localStorage.setItem('gameScore', JSON.stringify(gameScore));
    currentGameIndex = gameScore.length - 1;
  };
  // console.log(gameScore);

  localStorage.setItem('gameScore', JSON.stringify(gameScore)); 

  updateScoreboard();
  updateGameHistory();

  // const message = `
  // Match ${matchNumber} 
  // You played ${playerMove}.
  // The computer played ${computerMove}.
  // You ${result}.
  // `; 
  // alert(message);
}

function resetScore() {
  gameScore[currentGameIndex] = {
    wins: 0,
    ties: 0,
    losses: 0,
    matches: []
  };

  localStorage.setItem('gameScore', JSON.stringify(gameScore));
  updateScoreboard();
  updateGameHistory()
}

function updateGameHistory() {
  const historyTableBody = document.getElementById('historyTableBody');
  historyTableBody.innerHTML = '';

  gameScore.forEach((game, index) => {
    
    const classText = index === currentGameIndex ? ` class = "activeMatch"` : '';
  
    historyTableBody.innerHTML += `
    <tr${classText} data-index="${index}">
      <td>${index + 1}</td>
      <td>${game.wins}</td>
      <td>${game.ties}</td>
      <td>${game.losses}</td>
    </tr>
    `;

    // let row = historyTableBody.querySelector('tr');
    // row.classList.add('activeMatch');
  });
}


function viewGameDetails(index) {

  const gameDetails = document.getElementById('gameDetails');
  // gameDetails.innerHTML = `
  // Player move: ${game.playerMove}
  // Computer move: ${game.computerMove}
  // Result: ${game.result}

  gameScore[index].matches.forEach((match) => {
    gameDetails.innerHTML += 
    `
      Game: ${index + 1}
      Player move: ${match.playerMove}
      Computer move: ${match.computerMove}
      Result: ${match.result}
    `
  }) 

  // const match = gameScore[index].matches
  //   gameDetails.innerHTML = `
  //     Game: ${index + 1}
  //     Player move: ${match.playerMove}
  //     Computer move: ${match.computerMove}
  //     Result: ${match.result}
  // `
  // console.log(match)
}
console.log(currentGameIndex + 1);
