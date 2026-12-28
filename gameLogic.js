
export function determineWinner(playerMove, computerMove) {

  if(playerMove === computerMove) {
    return 'Tied';
  }
  else if (
  (playerMove === 'Rock' && computerMove === 'Scissors') ||
  (playerMove === 'Paper' && computerMove === 'Rock') ||
  (playerMove === 'Scissors' && computerMove === 'Paper')
  ) {
    return 'Win';
  }
  else {
    return 'Lose';
  }
}
