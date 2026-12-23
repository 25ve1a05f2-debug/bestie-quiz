
let createButton = document.getElementById("createButton");
let continueButton = document.getElementById("continueButton");

let currentQuestion = 0;
let score = 0;
let playerName = "";

// 10 Questions and Correct Answers

let questions = [

    {
        question: "What is one thing Sindhu never wants to lose?",
        options: ["Eating 🍕", "Sleeping 🥰", "Ashish 💌", "Scrolling reels 📱"],
        correct: 2
    },

    {
        question: "What is Sindhu's favourite way to spend time with Ashish?",
        options: ["Talking 💬", "Going on dates 💕", "Watching movies 🎬", "Long walks 🌸"],
        correct: 3
    },

    {
        question: "What makes Sindhu happy the most?",
        options: ["Ashish smile 😊", "Ashish hugs 🫂", "Ashish calls 📞", "Ashish love ❤️"],
        correct: 1
    },

    {
        question: "What is Sindhu's biggest dream?",
        options: ["Travelling together ✈️", "A happy future 💍", "Success 🌟", "A life with Ashish ❤️"],
        correct: 3
    },

    {
        question: "What place does Sindhu love to visit?",
        options: ["Beach 🏖️", "Mountains 🏔️", "Paris 🗼", "Anywhere with Ashish 💗"],
        correct: 3
    },

    {
        question: "What is Sindhu's favourite thing to do with Ashish?",
        options: ["Cuddling 🫂", "Talking for hours 💬", "Taking pictures 📸", "Going out 🌷"],
        correct: 0
    },

    {
        question: "What does Sindhu expect from Ashish?",
        options: ["Love ❤️", "Loyalty 🤝", "Time ⏰", "All of these 💗"],
        correct: 3
    },

    {
        question: "What makes Sindhu feel special?",
        options: ["Your compliments 🥰", "Surprises 🎁", "Your attention 💕", "Little efforts 🌹"],
        correct: 2
    },

    {
        question: "What would Sindhu choose for a day with Ashish?",
        options: ["Movie date 🎬", "Long drive 🚗", "Romantic dinner 🍽️", "Just staying together 🫶"],
        correct: 2
    },

    {
        question: "What is our love anniversary date?",
        options: ["January 1 ❤️", "February 14 💗", "November 24 💌", "December 25 🎄"],
        correct: 2
    }

];


// FIRST PAGE

createButton.addEventListener("click", function() {

    document.getElementById("homePage").style.display = "none";

    document.getElementById("quizPage").style.display = "block";

});


// NAME PAGE

continueButton.addEventListener("click", function() {

    playerName = document.getElementById("yourName").value.trim();

    if (playerName === "") {

        alert("Please enter your name!");

    }
    else {

        currentQuestion = 0;
        score = 0;

        document.getElementById("quizPage").style.display = "none";

        document.getElementById("questionsPage").style.display = "block";

        showQuestion();

    }

});


// DISPLAY QUESTIONS

function showQuestion() {

    document.getElementById("questionNumber").innerText =
        "Question " + (currentQuestion + 1) + " of 10";

    document.getElementById("questionText").innerText =
        questions[currentQuestion].question;

    let optionsDiv = document.getElementById("options");

    optionsDiv.innerHTML = "";

    questions[currentQuestion].options.forEach(function(option, index) {

        let optionButton = document.createElement("button");

        optionButton.className = "option";

        // FIRST QUESTION: SHOW PHOTOS

        if (currentQuestion === 0) {

            optionButton.innerHTML = `
                <img
                    src="image/option${index + 1}.jpg"
                    class="option-photo"
                    alt="Option ${index + 1}"
                >

                <span>${option}</span>
            `;

        }

        // REMAINING QUESTIONS: TEXT OPTIONS

        else {

            optionButton.innerText = option;

        }

        // CHECK ANSWER

        optionButton.addEventListener("click", function() {

            if (index === questions[currentQuestion].correct) {

                score++;

            }

            currentQuestion++;

            if (currentQuestion < questions.length) {

                showQuestion();

            }
            else {

                showResult();

            }

        });

        optionsDiv.appendChild(optionButton);

    });

}


// FINAL RESULT

function showResult() {

    let questionsPage = document.getElementById("questionsPage");

    questionsPage.innerHTML = `

        <h1>Quiz Completed! ❤️</h1>

        <h2>${playerName}, Your Score is ${score}/10 💗</h2>

        <p>Thank you for playing Sindhu's Love Quiz! 🥰</p>

        <h2>
            ${score === 10
                ? "Perfect! You know Sindhu so well! ❤️"
                : "Every answer tells a little love story! 💕"}
        </h2>

        <button id="playAgainButton">Play Again 🔄</button>

    `;


    // PLAY AGAIN

    document.getElementById("playAgainButton").addEventListener("click", function() {

        currentQuestion = 0;
        score = 0;

        questionsPage.innerHTML = `

            <h1>Our Love Quiz ❤️</h1>

            <h2 id="questionNumber">Question 1 of 10</h2>

            <p id="questionText"></p>

            <div id="options"></div>

        `;

        questionsPage.style.display = "none";

        document.getElementById("yourName").value = "";

        document.getElementById("quizPage").style.display = "block";

    });

}
