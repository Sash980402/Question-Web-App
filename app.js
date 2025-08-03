const questions = [
  {
    id: 1,
    question: "Which language runs in a web browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    answer: "JavaScript"
  },
  {
    id: 2,
    question: "What does CSS stand for?",
    options: [
      "Central Style Sheets",
      "Cascading Style Sheets",
      "Cascading Simple Sheets",
      "Cars SUVs Sailboats"
    ],
    answer: "Cascading Style Sheets"
  },
  {
    id: 3,
    question: "What does HTML stand for?",
    options: [
      "Hypertext Markup Language",
      "Hyperloop Machine Language",
      "Hyperlink and Text Markup Language",
      "Home Tool Markup Language"
    ],
    answer: "Hypertext Markup Language"
  },
  {
    id: 4,
    question: "What year was JavaScript launched?",
    options: ["1996", "1995", "1994", "None of the above"],
    answer: "1995"
  },
  {
    id: 5,
    question: "Which of these is a JavaScript framework?",
    options: ["React", "Laravel", "Django", "Flask"],
    answer: "React"
  }
];

// function loadTable (){
//     let tableHTML = '<table border="1"><tr>';

//             Object.keys(questions[0]).forEach(key => {
//                 tableHTML += `<th>${key}</th>`;
//             });

//             tableHTML += '</tr>';

//             questions.forEach(item => {
//                 tableHTML += '<tr>';
//                 Object.values(item).forEach(value => {
//                     tableHTML += `<td>${value}</td>`;
//                 });
//                 tableHTML += '</tr>';
//             });

//             tableHTML += '</table>';

//             document.body.innerHTML += tableHTML;
        
// }

function loadTable(){
    let body = "";
    for(const que of questions){
        let op = que.options.join(", ");
        body +=`
        <tr>
            <td>${que.id}</td>
            <td>${que.question}</td>
            <td>${op}</td>
            <td>${que.answer}</td>
        </tr>
        `;
    }
    // Insert rows into the tbody of the table
    const tbl = document.getElementById("tbl");
    if (tbl && tbl.tBodies.length > 0) {
        tbl.tBodies[0].innerHTML = body;
    }
}


loadTable();

////////////////////////////////////////////
function showOnlyQuizMode(modeId) {
    
    document.querySelectorAll('.quiz-mode').forEach(div => {
        div.style.display = 'none';
    });
    
    document.getElementById(modeId).parentElement.style.display = 'flex';
}

function showAllQuizModes() {
    document.querySelectorAll('.quiz-mode').forEach(div => {
        div.style.display = 'flex';
    });
}


function setProgressIndicator(containerId, current, total) {
    const container = document.getElementById(containerId);
    let indicator = container.querySelector('.progress-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'progress-indicator';
        container.prepend(indicator);
    }
    indicator.textContent = `Question ${current} of ${total}`;
}


const QUESTION_TIME = 20; 
let timerInterval = null;
let timeLeft = QUESTION_TIME;

function setTimer(containerId, onTimeout) {
    clearInterval(timerInterval);
    timeLeft = QUESTION_TIME;
    const container = document.getElementById(containerId);
    let timerDiv = container.querySelector('.question-timer');
    if (!timerDiv) {
        timerDiv = document.createElement('div');
        timerDiv.className = 'question-timer';
        container.prepend(timerDiv);
    }
    timerDiv.textContent = `Time left: ${timeLeft}s`;
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDiv.textContent = `Time left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            onTimeout();
        }
    }, 1000);
}

function clearTimer(containerId) {
    clearInterval(timerInterval);
    const container = document.getElementById(containerId);
    let timerDiv = container.querySelector('.question-timer');
    if (timerDiv) timerDiv.remove();
}

let currentIndex = 0;
function next() {
    showOnlyQuizMode('next');
    document.getElementById("tbl").style.display = "none";
    if (currentIndex < questions.length) {
        setProgressIndicator('nextid', currentIndex + 1, questions.length);
        const currentQuestion = questions[currentIndex];
        let optionsHTML = "";
        currentQuestion.options.forEach((option, index) => {
            optionsHTML += `
                <div>
                    <input type="radio" id="option${index}" name="answer" value="${option}">
                    <label for="option${index}">${option}</label>
                </div>
            `;
        });
        document.getElementById("nextid").innerHTML = `<div class='progress-indicator'>Question ${currentIndex + 1} of ${questions.length}</div>` +
            `<h3>Question ${currentQuestion.id}: ${currentQuestion.question}</h3>
            <form id="quizForm">
                ${optionsHTML}
            </form>`;
        setTimer('nextid', () => {
            document.getElementById("nextid").innerHTML += `<div style='color:red;font-weight:bold;'>Time's up! Moving to next question.</div>`;
            setTimeout(() => next(), 1000);
        });
       
        document.querySelectorAll('#nextid input[type="radio"]').forEach(input => {
            input.addEventListener('change', () => clearTimer('nextid'));
        });
        currentIndex++;
    } else {
        clearTimer('nextid');
        document.getElementById("nextid").innerHTML = "<h3>Quiz completed!</h3> <button onclick='resetQuiz()'>Return to Start</button>";
        document.getElementById("tbl").style.display = "table";
        currentIndex = 0;
    }
}

///////////////////////////////////////////////
let currentIndex1 = 0;

function next1(){
    showOnlyQuizMode('next1');
    document.getElementById("tbl").style.display = "none";
    if (currentIndex1 < questions.length) {
        setProgressIndicator('nextid1', currentIndex1 + 1, questions.length);
        const currentQuestion = questions[currentIndex1];
        let optionsHTML = "";
        currentQuestion.options.forEach((option, index) => {
            optionsHTML += `
                <div>
                    <input type="radio" id="option${index}" name="answer" value="${option}" onclick="checkAnswer('${option}', '${currentQuestion.answer}')">
                    <label for="option${index}">${option}</label>
                </div>
            `;
        });
        document.getElementById("nextid1").innerHTML = `<div class='progress-indicator'>Question ${currentIndex1 + 1} of ${questions.length}</div>` +
            `<h3>Question ${currentQuestion.id}: ${currentQuestion.question}</h3>
            <div id="feedback"></div>
            <form id="quizForm">
                ${optionsHTML}
            </form>`;
        setTimer('nextid1', () => {
            document.getElementById("feedback").innerHTML = `<span style='color:red;font-weight:bold;'>Time's up!</span>`;
            document.getElementById("feedback").style.backgroundColor = "red";
            setTimeout(() => next1(), 1000);
        });
        
        document.querySelectorAll('#nextid1 input[type="radio"]').forEach(input => {
            input.addEventListener('change', () => clearTimer('nextid1'));
        });
        currentIndex1++;
    } else {
        clearTimer('nextid1');
        document.getElementById("nextid1").innerHTML = "<h3>Quiz completed!</h3> <button onclick='resetQuiz()'>Return to Start</button>";
        document.getElementById("tbl").style.display = "table";
        currentIndex1 = 0;
    }
}

function checkAnswer (selectedOption , checkAnswer){
    const feedbackDiv = document.getElementById("feedback");
    
    if(selectedOption === checkAnswer){
      feedbackDiv.innerHTML = "<p style='color: white;'>correct!</p>"
      feedbackDiv.style.backgroundColor = "green"
    }else{
      feedbackDiv.innerHTML = "<p style='color: white;'>incorrect!</p>"
      feedbackDiv.style.backgroundColor = "red"
    }

    
}

//////////////////////////////////////////////////////////////////
let currentIndex2 = 0;
let count = 0;

function next2() {
    showOnlyQuizMode('next2');
    document.getElementById("tbl").style.display = "none";
    if (currentIndex2 < questions.length) {
        setProgressIndicator('nextid2', currentIndex2 + 1, questions.length);
        const currentQuestion = questions[currentIndex2];
        let optionsHTML = "";
        
        currentQuestion.options.forEach((option, index) => {
            optionsHTML += `
                <div>
                    <input type="radio" id="option${index}" name="answer" value="${option}" 
                           onclick="checkAnswer2('${option}', '${currentQuestion.answer}')">
                    <label for="option${index}">${option}</label>
                </div>
            `;
        });
        
        document.getElementById("nextid2").innerHTML = `<div class='progress-indicator'>Question ${currentIndex2 + 1} of ${questions.length}</div>` +
            `<h3>Question ${currentQuestion.id}: ${currentQuestion.question}</h3>
            <div id="feedback2"></div>
            <form id="quizForm">
                ${optionsHTML}
            </form>`;
        setTimer('nextid2', () => {
            document.getElementById("feedback2").innerHTML = `<span style='color:red;font-weight:bold;'>Time's up!</span>`;
            document.getElementById("feedback2").style.backgroundColor = "red";
            setTimeout(() => next2(), 1000);
        });
        
        document.querySelectorAll('#nextid2 input[type="radio"]').forEach(input => {
            input.addEventListener('change', () => clearTimer('nextid2'));
        });
        document.getElementById("nextid3").innerHTML = `Current Score: ${count}/${questions.length}`;
        
        currentIndex2++;
    } else {
        
        document.getElementById("nextid2").innerHTML = `
            <h3>Quiz completed!</h3>
            <p>Final Score: ${count}/${questions.length}</p>
            <button onclick='resetQuiz()'>Return to Start</button>
        `;
        document.getElementById("tbl").style.display = "table";
        
        
        currentIndex2 = 0;
        count = 0;
    }
}

function checkAnswer2(selectedOption, correctAnswer) {
    const feedbackDiv = document.getElementById("feedback2");
    if (selectedOption === correctAnswer) {
        feedbackDiv.innerHTML = "<p style='color: white;'>Correct!</p>";
        feedbackDiv.style.backgroundColor = "green";
        count++;
    } else {
        feedbackDiv.innerHTML = `<p style='color: white;'>Incorrect! The correct answer is ${correctAnswer}</p>`;
        feedbackDiv.style.backgroundColor = "red";
    }
    document.getElementById("nextid3").innerHTML = `Current Score: ${count}/${questions.length}`;
    
    setTimeout(() => {
        if (currentIndex2 <= questions.length) {
            next2();
        }
    }, 1000);
}

function resetQuiz() {
    clearTimer('nextid');
    clearTimer('nextid1');
    clearTimer('nextid2');
    document.getElementById("nextid").innerHTML = "";
    document.getElementById("nextid1").innerHTML = "";
    document.getElementById("nextid2").innerHTML = "";
    document.getElementById("nextid3").innerHTML = "";
    document.getElementById("tbl").style.display = "table";
    showAllQuizModes();
}

