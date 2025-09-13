var quiz = [
  {
    question: "Who is the founder of Pakistan?",
    options: ["Quaid", "Altaf", "Atta", "Nawaz Sharif"],
    correctAnswer: "Quaid",
  },
  {
    question: "Capital of Pakistan?",
    options: ["Karachi", "Islamabad", "Lahore", "Quetta"],
    correctAnswer: "Islamabad",
  },
  {
    question: "Agar app sai niche ghari gir jai to sab sai pehle kon uthai ga?",
    options: ["Imran Khan", "Ali Amin Gandapur", "Shehbaz Sharif", "Altaf"],
    correctAnswer: "Imran Khan",
  },
];

var currentQuestion = 0;
var score = 0;
var correctCount = 0;
var wrongCount = 0;
var scoreElement = document.getElementById("score");

function renderQuestions() {
  if (currentQuestion >= quiz.length) {
    showResult();
    return;
  }

  var questionElement = document.getElementById("question");
  questionElement.innerHTML = quiz[currentQuestion].question;

  var quizOptions = document.getElementById("quizOption");
  quizOptions.innerHTML = "";

  for (var i = 0; i < quiz[currentQuestion].options.length; i++) {
    quizOptions.innerHTML += `<li onclick="checkCorrect(event)">${quiz[currentQuestion].options[i]}</li>`;
  }
}

function goToNext() {
  currentQuestion++;
  renderQuestions();
}

function checkCorrect(event) {
  if (quiz[currentQuestion].correctAnswer == event.target.innerHTML) {
    event.target.style.backgroundColor = "green";
    event.target.style.color = "white";
    score += 10;
    correctCount++;
  } else {
    event.target.style.backgroundColor = "red";
    event.target.style.color = "white";
    wrongCount++;
  }
  scoreElement.innerHTML = "Score: " + score;
}

function showResult() {
  var questionElement = document.getElementById("question");
  var quizOptions = document.getElementById("quizOption");

  questionElement.innerHTML = "Quiz Finished!";
  quizOptions.innerHTML = "";

  var resultMsg =
    "<br>Total Correct: " +
    correctCount +
    "<br>Total Wrong: " +
    wrongCount +
    "<br>Final Score: " +
    score +
    "<br>";

  if (correctCount > wrongCount) {
    resultMsg +=
      "<br><span style='color:green; font-size:20px'>Bohat Ala ✅</span>";
  } else {
    resultMsg +=
      "<br><span style='color:red; font-size:20px'>Agli dafa zarror pass ho gai ❌</span>";
  }

  scoreElement.innerHTML = resultMsg;
}

renderQuestions();

