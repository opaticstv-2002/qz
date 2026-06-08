// DOM elements
const welcomeScreen = document.getElementById('welcome-screen');
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const startButton = document.getElementById('start-btn');
const countdownSpan = document.getElementById('countdown');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const scoreSpan = document.getElementById('score');
const finalScoreSpan = document.getElementById('final-score');
const maxScoreSpan = document.getElementById('max-score');
const resultMessage = document.getElementById('result-message');
const restartButton = document.getElementById('restart-btn');
const progressBar = document.getElementById('progress');

async function downloadStandaloneApp() {
  try {
    const [cssResponse, jsResponse] = await Promise.all([
      fetch('styles.css'),
      fetch('script.js')
    ]);

    if (!cssResponse.ok || !jsResponse.ok) {
      throw new Error('Unable to load source files for download.');
    }

    const cssText = await cssResponse.text();
    const jsText = await jsResponse.text();
    const bodyHtml = document.body.innerHTML.replace(/<script\s+src=["']script\.js["']>\s*<\/script>/i, '');
    const standaloneHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Quiz Game</title>
  <style>${cssText}</style>
</head>
<body>
  ${bodyHtml}
  <script>${jsText}</script>
</body>
</html>`;

    const blob = new Blob([standaloneHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const tempLink = document.createElement('a');
    tempLink.href = url;
    tempLink.download = 'quiz-game.html';
    document.body.appendChild(tempLink);
    tempLink.click();
    tempLink.remove();
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error(error);
    alert('Download failed. Please try again or check that the hosted files are available.');
  }
}

const downloadLink = document.getElementById('download-link');
downloadLink.addEventListener('click', async (event) => {
  event.preventDefault();
  await downloadStandaloneApp();
});

// Welcome screen auto-advance
function startWelcomeScreen() {
  let timeRemaining = 10;
  countdownSpan.textContent = timeRemaining;
  
  const countdownInterval = setInterval(() => {
    timeRemaining--;
    countdownSpan.textContent = timeRemaining;
    
    if (timeRemaining <= 0) {
      clearInterval(countdownInterval);
      welcomeScreen.classList.remove('active');
      startScreen.classList.add('active');
    }
  }, 1000);
}

// Start the welcome screen on page load
window.addEventListener('load', () => {
  startWelcomeScreen();
});

// Quiz questions
const quizQuestions = [
  {
    "question": "Which club won the 2025/26 Premier League title?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished second in the 2025/26 Premier League?",
    "answers": [
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Who won the 2025/26 Premier League Golden Boot?",
    "answers": [
      {
        "text": "Erling Haaland",
        "correct": true
      },
      {
        "text": "Igor Thiago",
        "correct": false
      },
      {
        "text": "Joao Pedro",
        "correct": false
      },
      {
        "text": "Ollie Watkins",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player won the 2025/26 Premier League Player of the Season award?",
    "answers": [
      {
        "text": "Erling Haaland",
        "correct": false
      },
      {
        "text": "Bruno Fernandes",
        "correct": true
      },
      {
        "text": "Ryan Cherki",
        "correct": false
      },
      {
        "text": "Declan Rice",
        "correct": false
      }
    ]
  },
  {
    "question": "Which manager was named 2025/26 Premier League Manager of the Season?",
    "answers": [
      {
        "text": "Mikel Arteta",
        "correct": true
      },
      {
        "text": "Micheal Carrick",
        "correct": false
      },
      {
        "text": "Pep Guardiola",
        "correct": false
      },
      {
        "text": "Andoni Iraola",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished third in the 2025/26 Premier League?",
    "answers": [
      {
        "text": "Manchester United",
        "correct": true
      },
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished fourth and qualified for the Champions League?",
    "answers": [
      {
        "text": "Aston Villa",
        "correct": true
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Bournemouth",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished fifth in the 2025/26 Premier League?",
    "answers": [
      {
        "text": "Brentford",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": true
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished sixth in the 2025/26 Premier League?",
    "answers": [
      {
        "text": "Bornemouth",
        "correct": true
      },
      {
        "text": "Newcastle United",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Everton",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club was relegated from the 2025/26 Premier League in 18th place?",
    "answers": [
      {
        "text": "Tottenham Hotspur",
        "correct": false
      },
      {
        "text": "Everton",
        "correct": false
      },
      {
        "text": "West Ham United",
        "correct": true
      },
      {
        "text": "Leeds United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished 19th and was relegated in 2025/26?",
    "answers": [
      {
        "text": "Burnley",
        "correct": true
      },
      {
        "text": "AFC Bournemouth",
        "correct": false
      },
      {
        "text": "Wolverhampton Wanderers",
        "correct": false
      },
      {
        "text": "West Ham United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished 20th and was relegated in the 2025/26 season?",
    "answers": [
      {
        "text": "Wolverhampton Wanderers",
        "correct": true
      },
      {
        "text": "Burnley",
        "correct": false
      },
      {
        "text": "Crystal Palace",
        "correct": false
      },
      {
        "text": "West Ham United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club achieved the most Premier League wins in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club scored the most goals in the 2025/26 Premier League season?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club conceded the fewest goals in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club earned the most draws in the 2025/26 season?",
    "answers": [
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Crystal Palace",
        "correct": false
      },
      {
        "text": "Bournemouth",
        "correct": true
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the highest points total in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which team had the longest winning streak in the 2025/26 Premier League?",
    "answers": [
      {
        "text": "Astern Villa",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Newcastle United",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the best home record in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the best away record in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player provided the most assists in the 2025/26 Premier League?",
    "answers": [
      {
        "text": "Bruno Fernandes",
        "correct": true
      },
      {
        "text": "Ryan Cherki",
        "correct": false
      },
      {
        "text": "Martin Odegaard",
        "correct": false
      },
      {
        "text": "Enzo Fernandez",
        "correct": false
      }
    ]
  },
  {
    "question": "Which team won the most matches without losing in a single run in 2025/26?",
    "answers": [
      {
        "text": "Aston Villa",
        "correct": true
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which stadium hosted the final day title-deciding match of 2025/26?",
    "answers": [
      {
        "text": "Shelhurst Park",
        "correct": true
      },
      {
        "text": "Anfield",
        "correct": false
      },
      {
        "text": "Emirates Stadium",
        "correct": false
      },
      {
        "text": "Old Trafford",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club won the most clean sheets in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player scored the fastest goal in the 2025/26 Premier League season?",
    "answers": [
      {
        "text": "Bran Mbeumo",
        "correct": false
      },
      {
        "text": "Hugo Etitike",
        "correct": false
      },
      {
        "text": "Matteus Fernandez",
        "correct": true
      },
      {
        "text": "Mohamed Salah",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished inside the top eight for the 2025/26 season?",
    "answers": [
      {
        "text": "Newcastle United",
        "correct": false
      },
      {
        "text": "Sunderland",
        "correct": true
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Everton",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player scored the winning goal in the title-clinching match?",
    "answers": [
      {
        "text": "Kai Havertz",
        "correct": false
      },
      {
        "text": "Noni Madueke",
        "correct": true
      },
      {
        "text": "Gabriel Jesus",
        "correct": false
      },
      {
        "text": "Bukayo Saka",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club was promoted to the Premier League for 2025/26 and avoided relegation?",
    "answers": [
      {
        "text": "Ipswich Town",
        "correct": false
      },
      {
        "text": "Sheffield United",
        "correct": false
      },
      {
        "text": "Bristol City",
        "correct": false
      },
      {
        "text": "Sunderland",
        "correct": true
      }
    ]
  },
  {
    "question": "Which club finished in the top half for the 2025/26 season?",
    "answers": [
      {
        "text": "Crystal Palace",
        "correct": false
      },
      {
        "text": "Sunderland",
        "correct": true
      },
      {
        "text": "Nottingham Forest",
        "correct": false
      },
      {
        "text": "Newcastle United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player won the 2025/26 Premier League Young Player of the Season?",
    "answers": [
      {
        "text": "Junior Kroupi",
        "correct": false
      },
      {
        "text": "Cole Palmer",
        "correct": false
      },
      {
        "text": "Nico O'Reilly",
        "correct": true
      },
      {
        "text": "Matteus Fernandez",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club signaled the signing of a major striker in the summer before 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": true
      }
    ]
  },
  {
    "question": "Which club produced the most home wins in the 2025/26 campaign?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished directly above Chelsea in the table?",
    "answers": [
      {
        "text": "Sunderland",
        "correct": false
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Brentford",
        "correct": true
      },
      {
        "text": "Everton",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club recorded the largest winning margin in a single match?",
    "answers": [
      {
        "text": "Nottingham Forest",
        "correct": true
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Newcastle United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player scored the most Premier League hat-tricks in 2025/26?",
    "answers": [
      {
        "text": "Jao Pedro",
        "correct": true
      },
      {
        "text": "Bukayo Saka",
        "correct": false
      },
      {
        "text": "Bruno Fernandes",
        "correct": false
      },
      {
        "text": "Hugo Etitike",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished with the most defeats in 2025/26?",
    "answers": [
      {
        "text": "Wolverhampton Wanderers",
        "correct": true
      },
      {
        "text": "Leeds United",
        "correct": false
      },
      {
        "text": "Burnley",
        "correct": false
      },
      {
        "text": "West Ham United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player scored a goal in the most consecutive league games?",
    "answers": [
      {
        "text": "Erling Haaland",
        "correct": true
      },
      {
        "text": "Mohamed Salah",
        "correct": false
      },
      {
        "text": "Bukayo Saka",
        "correct": false
      },
      {
        "text": "Benjamin Sesko",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the highest goal difference in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player was the captain of the title-winning team?",
    "answers": [
      {
        "text": "Bukayo Saka",
        "correct": false
      },
      {
        "text": "Declan Rice",
        "correct": false
      },
      {
        "text": "William Saliba",
        "correct": false
      },
      {
        "text": "Martin Odegaard",
        "correct": true
      }
    ]
  },
  {
    "question": "Which club finished in the relegation zone despite signing a marquee player?",
    "answers": [
      {
        "text": "West Ham United",
        "correct": true
      },
      {
        "text": "Wolverhampton Wanderers",
        "correct": false
      },
      {
        "text": "Leeds United",
        "correct": false
      },
      {
        "text": "Burnley",
        "correct": false
      }
    ]
  },
  {
    "question": "Which Premier League club had the most matches with at least one goal from their top striker?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished the season with fewer than 30 points?",
    "answers": [
      {
        "text": "Wolverhampton Wanderers",
        "correct": true
      },
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the first clean sheet of the 2025/26 season?",
    "answers": [
      {
        "text": "Aston Villa",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club lost the fewest home matches in the season?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club collected the most points in the 2nd half of the 2025/26 season?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": true
      }
    ]
  },
  {
    "question": "Which player won the November 2025 Premier League Player of the Month award?",
    "answers": [
      {
        "text": "Igor Thiago",
        "correct": true
      },
      {
        "text": "Bruno Fernandes",
        "correct": false
      },
      {
        "text": "Erling Haaland",
        "correct": false
      },
      {
        "text": "William Saliba",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club scored the fastest goal of the season?",
    "answers": [
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "West Ham United",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the youngest average squad age in 2025/26?",
    "answers": [
      {
        "text": "Chealsea",
        "correct": true
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club achieved a league double over Manchester City in 2025/26?",
    "answers": [
      {
        "text": "Aston Villa",
        "correct": true
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which Stadium had the highest attendance in the 2025/26 Premier League season?",
    "answers": [
      {
        "text": "Old Trafford",
        "correct": true
      },
      {
        "text": "Fly Emirates Stadium",
        "correct": false
      },
      {
        "text": "Etihad Stadium",
        "correct": false
      },
      {
        "text": "Anfield",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club qualified for the Europa League through league position?",
    "answers": [
      {
        "text": "Bournemouth",
        "correct": true
      },
      {
        "text": "Brentford",
        "correct": false
      },
      {
        "text": "Everton",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Which company supplied the premier league match balls?",
    "answers": [
      {
        "text": "Nike",
        "correct": false
      },
      {
        "text": "Adidas",
        "correct": false
      },
      {
        "text": "Castore",
        "correct": false
      },
      {
        "text": "Puma",
        "correct": true
      }
    ]
  },
  {
    "question": "Which club had the longest winless run of the season?",
    "answers": [
      {
        "text": "Wolverhampton Wanderers",
        "correct": true
      },
      {
        "text": "Burnley",
        "correct": false
      },
      {
        "text": "Leeds United",
        "correct": false
      },
      {
        "text": "Nottingham Forest",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player scored the most penalties in 2025/26?",
    "answers": [
      {
        "text": "Igor Thiago",
        "correct": true
      },
      {
        "text": "Erling Haaland",
        "correct": false
      },
      {
        "text": "Bruno Fernandes",
        "correct": false
      },
      {
        "text": "Cole Palmer",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club was the highest scorer away from home?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club drew the most away matches in 2025/26?",
    "answers": [
      {
        "text": "Bournemouth",
        "correct": true
      },
      {
        "text": "Crystal Palace",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club scored more than 75 goals in the 2025/26 season?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club went unbeaten in their last 10 matches of the season?",
    "answers": [
      {
        "text": "Bournemouth",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished the season with exactly 54 points?",
    "answers": [
      {
        "text": "Sunderland",
        "correct": true
      },
      {
        "text": "Newcastle United",
        "correct": false
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      }
    ]
  },
  {
    "question": "Which team earned a top-six finish for the first time in several years?",
    "answers": [
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Bournemouth",
        "correct": true
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Who scored the first hat-trick of the 2025/26 Premier League season?",
    "answers": [
      {
        "text": "Jean-Philippe Mateta",
        "correct": true
      },
      {
        "text": "Igor Thiago",
        "correct": false
      },
      {
        "text": "Joao Pedro",
        "correct": false
      },
      {
        "text": "Erling Haaland",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the best disciplinary record in 2025/26?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player finished second in the Golden Boot race?",
    "answers": [
      {
        "text": "Igor Thiago",
        "correct": true
      },
      {
        "text": "Joao Pedro",
        "correct": false
      },
      {
        "text": "Erling Haaland",
        "correct": false
      },
      {
        "text": "Antonie Semenyo",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the highest attendance average in 2025/26?",
    "answers": [
      {
        "text": "Manchester United",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club recorded the longest unbeaten run against its local rival?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club scored the most goals from outside the box in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": true
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the fewest yellow cards in the season?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished directly below Liverpool in the final table?",
    "answers": [
      {
        "text": "Bournemouth",
        "correct": true
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club secured a top-ten finish despite a midseason managerial change?",
    "answers": [
      {
        "text": "Chelsea",
        "correct": true
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      },
      {
        "text": "Bournemouth",
        "correct": false
      },
      {
        "text": "West Ham United",
        "correct": false
      }
    ]
  },
  {
    "question": "Who scored the premier league goal of the season in 2025/26?",
    "answers": [
      {
        "text": "Bryan Mbuemu",
        "correct": false
      },
      {
        "text": "Harission Reed",
        "correct": true
      },
      {
        "text": "Ollie Watkins",
        "correct": false
      },
      {
        "text": "Victor Gyokeres",
        "correct": false
      }
    ]
  },
  {
    "question": "Which rookie scored his first Premier League goal in the season opener?",
    "answers": [
      {
        "text": "Benjamin Sesko",
        "correct": false
      },
      {
        "text": "Victor Gyokeres",
        "correct": false
      },
      {
        "text": "Jao Pedro",
        "correct": false
      },
      {
        "text": "Hugo Etitike",
        "correct": true
      }
    ]
  },
  {
    "question": "Which club's goalkeeper kept the most clean sheets in 2025/26?",
    "answers": [
      {
        "text": "David Raya",
        "correct": true
      },
      {
        "text": "Alisson",
        "correct": false
      },
      {
        "text": "Giulugi Donnaruma",
        "correct": false
      },
      {
        "text": "Jordan Pickford",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the highest percentage of possession across the season?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished with 10 or more clean sheets?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Everton",
        "correct": false
      },
      {
        "text": "Burnley",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player scored the most goals from the box in 2025/26?",
    "answers": [
      {
        "text": "Igor Thiago",
        "correct": false
      },
      {
        "text": "Bruno Fernandes",
        "correct": false
      },
      {
        "text": "Erling Haaland",
        "correct": true
      },
      {
        "text": "Jao Pedro",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club recorded the season's biggest away win?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the longest unbeaten home run in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club ended the season with a negative goal difference but qualified for a European football?",
    "answers": [
      {
        "text": "Sunderland",
        "correct": true
      },
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club scored in every away game during a stretch of five consecutive matches?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player became the first to reach 20 league goals for the season?",
    "answers": [
      {
        "text": "Erling Haaland",
        "correct": true
      },
      {
        "text": "Igor Thiago",
        "correct": false
      },
      {
        "text": "Victor Gyokeres",
        "correct": false
      },
      {
        "text": "Jao Pedro",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had a player win the March 2026 Player of the Month award?",
    "answers": [
      {
        "text": "Manchester United",
        "correct": true
      },
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished one place above Newcastle United in the table?",
    "answers": [
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Fulham",
        "correct": true
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had the most red cards?",
    "answers": [
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": true
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club trailed the title race at Christmas?",
    "answers": [
      {
        "text": "Aston Villa",
        "correct": true
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club ended the season with the fewest draws?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club scored the most goals in the second half of matches?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Who won the Premier League Transfer of the Season award for the 2025/26 season?",
    "answers": [
      {
        "text": "Sammie Lammens",
        "correct": true
      },
      {
        "text": "Jao Pedro",
        "correct": false
      },
      {
        "text": "Giulugi Donnaruma",
        "correct": false
      },
      {
        "text": "Victor Gyokeres",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had fewer than 44 points but avoided relegation?",
    "answers": [
      {
        "text": "Tottenham Hotspur",
        "correct": true
      },
      {
        "text": "Brighton & Hove Albion",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": false
      }
    ]
  },
  {
    "question": "Which player won the December 2025 Player of the Month award?",
    "answers": [
      {
        "text": "Erling Haaland",
        "correct": false
      },
      {
        "text": "Domonic Calvert Lewin",
        "correct": true
      },
      {
        "text": "Jao Pedro",
        "correct": false
      },
      {
        "text": "Igor Thiago",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished the season with exactly 45 points?",
    "answers": [
      {
        "text": "Newcastle United",
        "correct": false
      },
      {
        "text": "Leeds United",
        "correct": false
      },
      {
        "text": "Crystal Palace",
        "correct": true
      },
      {
        "text": "West Ham United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club had a winless streak of more than eight games?",
    "answers": [
      {
        "text": "Everton",
        "correct": true
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Tottenham Hotspur",
        "correct": false
      },
      {
        "text": "Newcastle United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club earned three points with a stoppage-time winner against Liverpool?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Chelsea",
        "correct": true
      }
    ]
  },
  {
    "question": "Which club scored the most goals from set pieces in 2025/26?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Chelsea",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club was unbeaten against Arsenal in league fixtures?",
    "answers": [
      {
        "text": "Aston Villa",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club accumulated the highest number of points in the 2nd half of the season?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": true
      }
    ]
  },
  {
    "question": "Which club recorded the season's only 5-0 away victory?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Aston Villa",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished the season with a double-digit winning margin over the second place?",
    "answers": [
      {
        "text": "Arsenal",
        "correct": true
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Manchester City",
        "correct": false
      },
      {
        "text": "Manchester United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club was known for the most late goals scored in 2025/26?",
    "answers": [
      {
        "text": "Liverpool",
        "correct": true
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      },
      {
        "text": "West Ham United",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club's striker scored the 100th goal of the season in the Premier League?",
    "answers": [
      {
        "text": "Manchester City",
        "correct": true
      },
      {
        "text": "Manchester United",
        "correct": false
      },
      {
        "text": "Liverpool",
        "correct": false
      },
      {
        "text": "Arsenal",
        "correct": false
      }
    ]
  },
  {
    "question": "Which club finished immediately above the relegation zone?",
    "answers": [
      {
        "text": "Tottenham Hotspur",
        "correct": true
      },
      {
        "text": "Burnley",
        "correct": false
      },
      {
        "text": "Leeds United",
        "correct": false
      },
      {
        "text": "Everton",
        "correct": false
      }
    ]
  }
];;

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener('click', startQuiz);
restartButton.addEventListener('click', restartQuiz);
setDownloadLink();

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answersDisabled = false;
  scoreSpan.textContent = score;
  startScreen.classList.remove('active');
  resultScreen.classList.remove('active');
  quizScreen.classList.add('active');
  showQuestion();
}

function showQuestion() {
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + '%';
  questionText.textContent = currentQuestion.question;
  answersContainer.innerHTML = '';

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement('button');
    button.textContent = answer.text;
    button.classList.add('answer-btn');
    button.dataset.correct = answer.correct;
    button.addEventListener('click', selectAnswer);
    answersContainer.appendChild(button);
  });
}

function selectAnswer(e) {
  if (answersDisabled) return;
  answersDisabled = true;
  const selectedButton = e.target;
  const correct = selectedButton.dataset.correct === 'true';

  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === 'true') {
      button.classList.add('correct');
    } else {
      button.classList.add('incorrect');
    }
  });

  if (correct) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 800);
}

function showResults() {
  quizScreen.classList.remove('active');
  resultScreen.classList.add('active');
  finalScoreSpan.textContent = score;
  if (score === quizQuestions.length) {
    resultMessage.textContent = 'Perfect Score! Well done!';
  } else if (score >= quizQuestions.length / 2) {
    resultMessage.textContent = 'Good job! You scored above average.';
  } else {
    resultMessage.textContent = 'Better luck next time! Keep practicing.';
  }
}

function restartQuiz() {
  resultScreen.classList.remove('active');
  startScreen.classList.add('active');
  startQuiz();
}

function setDownloadLink() {
  if (!downloadLink) return;

  let githubUrl = 'https://github.com/YOUR_USERNAME/YOUR_REPO/archive/refs/heads/main.zip';

  if (window.location.hostname.endsWith('.github.io')) {
    const username = window.location.hostname.replace('.github.io', '');
    const pathSegments = window.location.pathname.split('/').filter(Boolean);
    const repoName = pathSegments.length > 0 ? pathSegments[0] : document.title.toLowerCase().replace(/\s+/g, '-');
    githubUrl = `https://github.com/${username}/${repoName}/archive/refs/heads/main.zip`;
  }

  downloadLink.href = githubUrl;
  downloadLink.textContent = 'Download App Source';
  downloadLink.title = 'Download the app source code as a ZIP from GitHub';
}