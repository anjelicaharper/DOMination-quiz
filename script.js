// Quiz data //

const questions = [
    {
      question: "What is the capital of California?",
      answers: [
        { text: "Los Angeles", correct: false },
        { text: "San Francisco", correct: false },
        { text: "Sacramento", correct: true },
        { text: "San Diego", correct: false },
      ],
    },
    {
      question: "Which planet is known as the Red Planet?",
      answers: [
        { text: "Earth", correct: false },
        { text: "Mars", correct: true },
        { text: "Venus", correct: false },
        { text: "Jupiter", correct: false },
      ],
    },
    {
      question: "What is 2 + 2?",
      answers: [
        { text: "3", correct: false },
        { text: "4", correct: true },
        { text: "5", correct: false },
        { text: "22", correct: false },
      ],
    },
    {
      question: "What language is used for styling web pages?",
      answers: [
        { text: "HTML", correct: false },
        { text: "CSS", correct: true },
        { text: "JavaScript", correct: false },
        { text: "Python", correct: false },
      ],
    },
    {
      question: "What musician made the song 'Thriller'?",
      answers: [
        { text: "Prince", correct: false },
        { text: "Michael Jackson", correct: true },
        { text: "Stevie Wonder", correct: false },
        { text: "Whitney Houston", correct: false },
      ],
    }
  ];
  
  // DOM element references //

  const startScreen = document.getElementById("start-screen");
  const startButton = document.getElementById("start-btn");
  const questionText = document.getElementById("question-text");
  const answerButtons = document.getElementById("answer-buttons");
  const nextButton = document.getElementById("next-btn");
  const scorePanel = document.getElementById("score-panel");
  const finalScore = document.getElementById("final-score");
  const restartButton = document.getElementById("restart-btn");
  const quizBox = document.getElementById("quiz-box");
  
  // State variables //

  let currentQuestionIndex = 0;
  let shuffledQuestions = [];
  let score = 0;
  
  // Event listeners //
 
  startButton.addEventListener("click", startQuiz);
  restartButton.addEventListener("click", startQuiz);
  nextButton.addEventListener("click", handleNextQuestion);
  
  // Start the quiz //

  function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
  
    // Hide other panels, show quiz //
    scorePanel.classList.add("hide");
    startScreen.classList.add("hide");
    quizBox.classList.remove("hide");
  
    nextButton.innerText = "Next";
  
    // Shuffle the questions each time quiz starts //
    shuffledQuestions = shuffleArray([...questions]);
  
    showQuestion();
  }
  
  // Show the current question //
 
  function showQuestion() {
    resetState();
  
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
  
    // Create a button for each answer //
    currentQuestion.answers.forEach((answer) => {
      const button = document.createElement("button");
      button.innerText = answer.text;
      button.classList.add("answer-button");
  
      if (answer.correct) {
        button.dataset.correct = true;
      }
  
      button.addEventListener("click", selectAnswer);
  
      answerButtons.appendChild(button);
    });
  }
  
  // Reset question state //

  function resetState() {
    nextButton.classList.add("hide");
    answerButtons.innerHTML = "";
  }
  
  // Handle answer selection //

  function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === "true";
  
    // Disable all buttons after one is clicked //
    Array.from(answerButtons.children).forEach((button) => {
      button.disabled = true;
    });
  
    // Visual feedback //
    if (isCorrect) {
      selectedButton.classList.add("correct");
      score++;
    } else {
      selectedButton.classList.add("wrong");
  
      const correctButton = Array.from(answerButtons.children).find(
        (btn) => btn.dataset.correct === "true"
      );
      if (correctButton) {
        correctButton.classList.add("correct");
      }
    }
  
    // Show next button or final score label //
    nextButton.innerText = currentQuestionIndex < shuffledQuestions.length - 1
      ? "Next"
      : "Show Score";
    nextButton.classList.remove("hide");
  }
  
  // Handle next button click //

  function handleNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < shuffledQuestions.length) {
      showQuestion();
    } else {
      showScore();
    }
  }
  
  // Show final score //
 
  function showScore() {
    quizBox.classList.add("hide");
    scorePanel.classList.remove("hide");
    finalScore.innerText = `You answered ${score} out of ${shuffledQuestions.length} correctly.`;
  }
  
  // Shuffle array //
  
  function shuffleArray(array) {
    return array.sort(() => Math.random() - 0.5);
  }