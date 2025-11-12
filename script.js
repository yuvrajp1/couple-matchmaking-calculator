function calculateLove() {
  const name1 = document.getElementById('name1').value.trim();
  const name2 = document.getElementById('name2').value.trim();
  const resultDiv = document.getElementById('result');

  if (!name1 || !name2) {
    showResult("Enter both names, lovebirds 😘");
    return;
  }

  const yourName = "Yuvi"; // 👈 change this
  const herName = "HerName"; // 👈 change this

  if (
    (name1.toLowerCase() === yourName.toLowerCase() &&
     name2.toLowerCase() === herName.toLowerCase()) ||
    (name1.toLowerCase() === herName.toLowerCase() &&
     name2.toLowerCase() === yourName.toLowerCase())
  ) {
    showResult(`💘 Couple Match Score: 100% 💘\n${herName} & ${yourName} are a perfect match ❤️`);
    return;
  }

  const score = Math.floor(Math.random() * 80) + 20;
  showResult(`💞 Couple Match Score: ${score}% 💞\n${name1} & ${name2} have a cute vibe 💐`);
}

// Typewriter effect for result
function showResult(text) {
  const resultDiv = document.getElementById('result');
  resultDiv.innerHTML = "";
  resultDiv.style.width = "0";
  resultDiv.style.animation = "none";

  setTimeout(() => {
    resultDiv.textContent = text;
    resultDiv.style.animation = "typing 2s steps(40, end) forwards, blink 0.6s step-end infinite";
  }, 100);
}
