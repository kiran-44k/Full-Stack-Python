const questions = document.querySelectorAll('#q1');
const progressBar = document.createElement('div');
progressBar.id = 'progress-bar';
document.querySelector('.quiz').insertBefore(progressBar, questions[0]);

let current = 0;
let correctAnswers = 0;
const correctIndexes = [2, 3, 0, 0, 2, 2, 0, 3, 0, 2, 1, 0, 3, 2, 1];

showQuestion(current);
startTimer();

function showQuestion(index) {
  questions.forEach((q, i) => {
    q.style.display = i === index ? 'block' : 'none';
  });
  resetProgressBar();
}

function resetProgressBar() {
  progressBar.style.transition = 'none';
  progressBar.style.transform = 'scaleX(1)';
  setTimeout(() => {
    progressBar.style.transition = 'transform 10s linear';
    progressBar.style.transform = 'scaleX(0)';
  }, 50);
}

function startTimer() {
  const time = setTimeout(() => {
    nextQuestion();
  }, 10000);

  const options = questions[current].querySelectorAll('input[type="radio"]');
  options.forEach((opt, idx) => {
    opt.onclick = () => {
      clearTimeout(time);
      evaluate(idx);
      setTimeout(() => nextQuestion(), 1000);
    };
  });
}

function evaluate(selectedIdx) {
  const options = questions[current].querySelectorAll('input[type="radio"]');
  const parent = options[selectedIdx].parentElement;
  if (selectedIdx === correctIndexes[current]) {
    correctAnswers++;
    parent.classList.add('correct');
  } else {
    parent.classList.add('incorrect');
    options[correctIndexes[current]].parentElement.classList.add('correct');
  }
}

function nextQuestion() {
  current++;
  if (current < questions.length) {
    showQuestion(current);
    startTimer();
  } else {
    showResult();
  }
}

function showResult() {
  document.querySelector('.quiz').style.display = 'none';
  document.getElementById('result').classList.remove('hidden');
  document.getElementById('score').innerText = `Your score: ${correctAnswers}/15`;
  showStars(correctAnswers);
  updateTopScores(correctAnswers);
}

function showStars(score) {
  const stars = document.getElementById('stars');
  const fullStars = Math.round((score / 15) * 5);
  for (let i = 0; i < 5; i++) {
    stars.innerHTML += i < fullStars ? '⭐' : '☆';
  }
}

function updateTopScores(score) {
  let topScores = JSON.parse(localStorage.getItem('top5')) || [];
  topScores.push(score);
  topScores.sort((a, b) => b - a);
  topScores = topScores.slice(0, 5);
  localStorage.setItem('top5', JSON.stringify(topScores));
  const ul = document.getElementById('top');
  ul.innerHTML = '';
  topScores.forEach((s, i) => {
    ul.innerHTML += `<li>#${i + 1} - ${s}/15</li>`;
  });
}
