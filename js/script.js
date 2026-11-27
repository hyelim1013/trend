const introScreen = document.querySelector('#intro-screen');
const characterScreen = document.querySelector('#character-screen');
const startButton = document.querySelector('#start-button');
const backButton = document.querySelector('#back-button');
const confirmButton = document.querySelector('#confirm-button');
const selectionNote = document.querySelector('#selection-note');
const characterCards = [...document.querySelectorAll('.character-card')];

let selectedCharacter = '';

function showScreen(screenToShow, screenToHide) {
  screenToHide.hidden = true;
  screenToShow.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

startButton.addEventListener('click', () => {
  showScreen(characterScreen, introScreen);
  characterCards[0].focus();
});

backButton.addEventListener('click', () => {
  showScreen(introScreen, characterScreen);
  startButton.focus();
});

characterCards.forEach((card) => {
  card.addEventListener('click', () => {
    selectedCharacter = card.dataset.character;
    characterCards.forEach((option) => {
      const isSelected = option === card;
      option.classList.toggle('is-selected', isSelected);
      option.setAttribute('aria-pressed', String(isSelected));
    });
    confirmButton.disabled = false;
    selectionNote.textContent = `${selectedCharacter} 캐릭터를 선택했어요.`;
  });
});

confirmButton.addEventListener('click', () => {
  if (!selectedCharacter) return;
  selectionNote.textContent = `${selectedCharacter}와 함께 유행의 거리를 준비하고 있어요!`;
  confirmButton.querySelector('span:first-child').textContent = '준비 완료';
});
