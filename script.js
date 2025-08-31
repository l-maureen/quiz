var icon = document.getElementById("icon");

icon.onclick = function(){
    document.body.classList.toggle("dark-theme");
}

const questions = [
    {
        question: "What is the capital of Hawaii?",
        answers: [
            { text: "Washington D.C.", correct: false},
            { text: "Honolulu", correct: true},
            { text: "Austin, TX", correct: false},
            { text: "Seattle", correct: false},
        ]
    },
    {
        question: "What is the capital of Texas?",
        answers: [
            { text: "Austin, TX", correct: true},
            { text: "Houston, TX", correct: false},
            { text: "Dallas, TX", correct: false},
            { text: "Arlington, TX", correct: false},
        ]
    },
    {
        question: "How many seasons are there in Hawaii?",
        answers: [
            { text: "Three", correct: false},
            { text: "One", correct: false},
            { text: "Four", correct: false},
            { text: "Two", correct: true},
        ]
    },
    {
        question: "what ocean connected United States to Japan?",
        answers: [
            { text: "Atlantic Ocean", correct: false},
            { text: "Pacific Ocean", correct: true},
            { text: "Arctic Ocean", correct: false},
            { text: "Southern Ocean", correct: false},
        ]
    }  
];

//Each of the Id from the html is assigned to each variable. The questionElement manipulates and retrieves data from the Id location. The answerButtons is to update the answer buttons of each question. The nextButton is for clicking the "Next" button to start the next question in the next page.
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

//The variable currentQuestionIndex is to keep track of the current question
//The variable score is to store and update the score. 
//The indices 0 is equal to 1.
let currentQuestionIndex = 0;
let score = 0;

//The purpose of this function is to start a question. 
//The showQuiz()function inside this function: It is to display the current question based on the currentQuestionIndex. In this case, it is the first question since the currentQuestionIndex is 0.
function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
//This function is is to display the current question based on the currentQuestionIndex.
//The let currentQuestion = questions[currentQuestionIndex];: It uses the currentQuestionIndex to retrieve each question from the "questions" array. 
//The let questionNo = currentQuestionIndex + 1;: It stores and keep track of the current question. It goes to the next question ( + 1) of the currentQuestionIndex that is stored in the let isCorrect when the question is answered.
//resetState(): This is the function resets the quiz. But we need to define this function first.
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    //The currentQuestion.answer....: It loops all the possible answers based on the current question (the variable currentQuestion) and create a button for each answer.
    //const button = ...: It create a new element called button that stored in a variable button for each answer in each button.
    //button.innerHTML = ...: It display an answer in each button.
    //button.classList...: Add the styling of the class "btn" that is in the html to the button.
    //answerButtons.appendChild...: Append each button as a child elements to the answerButtons.
    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("ans-btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}  

//The function resetState(): To reset the quiz. 
//nextButton...: Hide the nextButton
//while...answerButton...: It uses the while loop method() to remove all the first child elements of the variable answerButtons. In other words, the answers in the html file are removed and replaced by the answers in the javascript file.
function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

//The function selectAnswer(){}: Deterimine if the button answer is correct or not and shows the "Next" button.
//const selectedBtn...: It retrieves the answer button that was chosen by accessing the target of the event object is stored in the variable selectedBtn.
//const isCorrect...: To determine if the answer is true.
//selectedBtn...("correct"): Check if it is the correct answer button. 
//else...: Cross if it the answer button is incorrect. 
//correct code: &#x2713
//incorrect code:  &#10007
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if(isCorrect){
        //selectedBtn.classList.add("correct");
        selectedBtn.innerHTML += "&#x2713";
        score++;
    }else{
        //selectedBtn.classList.add("incorrect");
        selectedBtn.innerHTML += " &#10007";
    }

    //The Array.from...: This loops all the answers to mark which one is correct or not. It will show the symbols of which one is correct and incorrect.
    //The button.disabled...: It disable all buttons once the user clicks on the answer button.
    //nextButton.style...: It shows the next button. Click on it to show the next question and answer buttons. It will do it over and over again once the user clicks on the answer button. 
    Array.from(answerButtons.children).forEach(button => {
        if(button !== selectedBtn) {
            if(button.dataset.correct === "true"){
                //button.classList.add("correct");
                button.innerHTML += " &#x2713;";
            } else {
                //button.classList.add("incorrect");
                button.innerHTML += " &#10007;";
            }
        }
        button.disabled = true; 
    });

    nextButton.style.display = "block"; 
} 

//The function showScore(){}: It displays the final score when all the questions are answered.
//questionElement...: It shows the message of the score out all the quesitons.
//nextButton...: The nextbutton is now change the message from "Next" to "Do Over" at the end of the quiz where it displays the final score.
function showScore(){
    resetState();
    questionElement.innerHTML = `${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Do Over?";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();

var icon = document.getElementById("icon");

if(localStorage.getItem("theme") == null){
    localStorage.setItem("theme", "light");
}


let localDate = localStorage.getItem("theme");

if(localDate == "light"){
    icon.src = "darkthemeimg/moon.png";
    document.body.classList.remove("dark-theme");
}
else if(localDate == "dark"){
    icon.src = "darkthemeimg/sun.png";
    document.body.classList.add("dark-theme");
}

icon.onclick = function(){
    document.body.classList.toggle("dark-theme");
    if(document.body.classList.contains("dark-theme")){
        icon.src = "darkthemeimg/sun.png";
        localStorage.setItem("theme", "dark");
    }else{
        icon.src = "darkthemeimg/moon.png";
        localStorage.setItem("theme", "light");
    }
}


