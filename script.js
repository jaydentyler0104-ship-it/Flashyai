let flashcards = [];
let currentCard = 0;
let showingQuestion = true;

function addCard() {
  const question = document.getElementById("question").value;
  const answer = document.getElementById("answer").value;

  if (!question || !answer) {
    alert("Fill in both fields");
    return;
  }

  flashcards.push({ question, answer });

  document.getElementById("question").value = "";
  document.getElementById("answer").value = "";

  currentCard = flashcards.length - 1;
  showingQuestion = true;
  renderCard();
}

function renderCard() {
  const cardText = document.getElementById("cardText");

  if (flashcards.length === 0) {
    cardText.textContent = "No flashcards yet";
    return;
  }

  const card = flashcards[currentCard];

  cardText.textContent = showingQuestion
    ? card.question
    : card.answer;
}

function flipCard() {
  if (flashcards.length === 0) return;

  showingQuestion = !showingQuestion;
  renderCard();
}

function nextCard() {
  if (flashcards.length === 0) return;

  currentCard = (currentCard + 1) % flashcards.length;
  showingQuestion = true;
  renderCard();
}

function prevCard() {
  if (flashcards.length === 0) return;

  currentCard =
    (currentCard - 1 + flashcards.length) % flashcards.length;

  showingQuestion = true;
  renderCard();
}
