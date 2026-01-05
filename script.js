document.getElementById('submitBtn').addEventListener('click', checkAnswer);

function checkAnswer() {
  const input = document.getElementById('answer').value.trim();

  // 정답
  const correctAnswer = '해';

  if (input === correctAnswer) {
    document.getElementById('screen1').style.display = 'none';
    document.getElementById('screen2').style.display = 'block';
  } else {
    alert('❌ 틀렸어요! 다시 생각해보세요 😊');
  }
}
