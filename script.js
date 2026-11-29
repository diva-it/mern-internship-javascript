
let questions = [
    {
        q: "HTML is used for?",
        options: ["Styling", "Web pages", "Database"],
        answer: "Web pages"
    },
    {
        q: "CSS is used for?",
        options: ["Styling", "Programming", "Storage"],
        answer: "Styling"
    },
    {
        q: "JavaScript is used for?",
        options: ["Design", "Interaction", "Database"],
        answer: "Interaction"
    }
];

let index = 0;
let score = 0;

function showQuestion() {
    document.getElementById("question").innerHTML = questions[index].q;

    let options = "";

    questions[index].options.forEach(function(item) {
        options += `<button onclick="checkAnswer('${item}')">${item}</button>`;
    });

    document.getElementById("options").innerHTML = options;
}

function checkAnswer(answer) {
    if (answer == questions[index].answer) {
        score++;
    }

    index++;

    if (index < questions.length) {
        showQuestion();
    } else {
        document.getElementById("question").innerHTML = "Quiz Completed!";
        document.getElementById("options").innerHTML = "";
        document.getElementById("score").innerHTML =
            "Your Score: " + score + "/3";
    }
}

function restart() {
    index = 0;
    score = 0;
    document.getElementById("score").innerHTML = "";
    showQuestion();
}

showQuestion();