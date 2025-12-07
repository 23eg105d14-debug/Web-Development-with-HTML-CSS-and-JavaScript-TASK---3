function showAlert() {
    alert("Button clicked!");
}

document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("theme-toggle");
    if (toggleButton) {
        const currentTheme = localStorage.getItem("theme");
        if (currentTheme === "dark") {
            document.body.classList.add("dark");
            toggleButton.textContent = "Light Mode";
        }
        toggleButton.addEventListener("click", function () {
            document.body.classList.toggle("dark");
            const darkModeOn = document.body.classList.contains("dark");
            toggleButton.textContent = darkModeOn ? "Light Mode" : "Dark Mode";
            localStorage.setItem("theme", darkModeOn ? "dark" : "light");
        });
    }

    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();
            let name = document.getElementById("name").value.trim();
            let email = document.getElementById("email").value.trim();
            let message = document.getElementById("message").value.trim();
            let valid = true;
            document.getElementById("nameError").textContent = "";
            document.getElementById("emailError").textContent = "";
            document.getElementById("msgError").textContent = "";
            if (name === "") {
                document.getElementById("nameError").textContent = "Name is required.";
                valid = false;
            }
            if (email === "" || !email.includes("@")) {
                document.getElementById("emailError").textContent = "Enter a valid email.";
                valid = false;
            }
            if (message === "") {
                document.getElementById("msgError").textContent = "Message is required.";
                valid = false;
            }
            if (valid) {
                alert("Form submitted successfully!");
                contactForm.reset();
            }
        });
    }

    const addTaskBtn = document.getElementById("addTaskBtn");
    if (addTaskBtn) {
        addTaskBtn.addEventListener("click", addTask);
    }

    const quizQuestionEl = document.getElementById("quiz-question");
    const quizOptionsEl = document.getElementById("quiz-options");
    const quizResultEl = document.getElementById("quiz-result");
    const nextQuestionBtn = document.getElementById("next-question");

    if (quizQuestionEl && quizOptionsEl && nextQuestionBtn) {
        const questions = [
            {
                q: "What does HTML stand for?",
                options: [
                    "HyperText Markup Language",
                    "Hyperlinks and Text Making Language",
                    "Home Tool Markup Language",
                    "Hyper Transfer Markup Language"
                ],
                answer: 0
            },
            {
                q: "Which CSS property changes text color?",
                options: ["font-style", "color", "background", "text-align"],
                answer: 1
            },
            {
                q: "Which keyword declares a variable in JavaScript?",
                options: ["var", "int", "func", "letvar"],
                answer: 0
            }
        ];
        let currentIndex = 0;
        let score = 0;
        let selected = null;

        function loadQuestion() {
            const item = questions[currentIndex];
            quizQuestionEl.textContent = item.q;
            quizOptionsEl.innerHTML = "";
            quizResultEl.textContent = "";
            selected = null;
            item.options.forEach(function (opt, idx) {
                const btn = document.createElement("button");
                btn.textContent = opt;
                btn.className = "btn-secondary";
                btn.addEventListener("click", function () {
                    selected = idx;
                    checkQuizAnswer();
                });
                quizOptionsEl.appendChild(btn);
            });
        }

        function checkQuizAnswer() {
            if (selected === null) return;
            if (selected === questions[currentIndex].answer) {
                quizResultEl.textContent = "Correct!";
                quizResultEl.style.color = "green";
                score++;
            } else {
                quizResultEl.textContent = "Incorrect.";
                quizResultEl.style.color = "red";
            }
        }

        nextQuestionBtn.addEventListener("click", function () {
            if (currentIndex < questions.length - 1) {
                currentIndex++;
                loadQuestion();
            } else {
                quizQuestionEl.textContent = "Quiz finished!";
                quizOptionsEl.innerHTML = "";
                quizResultEl.textContent = "Your score: " + score + " / " + questions.length;
                nextQuestionBtn.disabled = true;
            }
        });

        loadQuestion();
    }

    const carouselImg = document.getElementById("carousel-image");
    const carouselCaption = document.getElementById("carousel-caption");
    const prevImageBtn = document.getElementById("prev-image");
    const nextImageBtn = document.getElementById("next-image");

    if (carouselImg && carouselCaption && prevImageBtn && nextImageBtn) {
        const slides = [
            {
                src: "https://picsum.photos/seed/html/800/400",
                caption: "Practice HTML structure."
            },
            {
                src: "https://picsum.photos/seed/css/800/400",
                caption: "Style pages with CSS."
            },
            {
                src: "https://picsum.photos/seed/js/800/400",
                caption: "Add interactivity using JavaScript."
            }
        ];
        let currentSlide = 0;

        function showSlide(index) {
            currentSlide = (index + slides.length) % slides.length;
            carouselImg.classList.remove("fade");
            void carouselImg.offsetWidth;
            carouselImg.src = slides[currentSlide].src;
            carouselCaption.textContent = slides[currentSlide].caption;
            carouselImg.classList.add("fade");
        }

        prevImageBtn.addEventListener("click", function () {
            showSlide(currentSlide - 1);
        });
        nextImageBtn.addEventListener("click", function () {
            showSlide(currentSlide + 1);
        });

        showSlide(0);
    }

    const getJokeBtn = document.getElementById("getJokeBtn");
    if (getJokeBtn) {
        getJokeBtn.addEventListener("click", getJoke);
    }
});

function addTask() {
    const input = document.getElementById("taskInput");
    const list = document.getElementById("taskList");
    if (!input || !list) return;
    const text = input.value.trim();
    if (text === "") return;
    const taskDiv = document.createElement("div");
    taskDiv.className = "task";
    const span = document.createElement("span");
    span.textContent = text;
    const btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.addEventListener("click", function () {
        taskDiv.remove();
    });
    taskDiv.appendChild(span);
    taskDiv.appendChild(btn);
    list.appendChild(taskDiv);
    input.value = "";
}

function getJoke() {
    fetch("https://official-joke-api.appspot.com/random_joke")
        .then(function (res) {
            return res.json();
        })
        .then(function (data) {
            const result = document.getElementById("apiResult");
            if (result) {
                result.textContent = data.setup + " — " + data.punchline;
            }
        })
        .catch(function () {
            const result = document.getElementById("apiResult");
            if (result) {
                result.textContent = "Failed to fetch joke.";
            }
        });
}




