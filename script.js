document.addEventListener('DOMContentLoaded', () => {
    // Initialize Scroll Animations
    AOS.init({ duration: 800, once: true });

    // Mobile Navbar Toggle
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav-links');

    if (burger) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('active');
        });
    }

    // Leaderboard Logic
    const leaderboardBody = document.getElementById('leaderboardBody');
    if (leaderboardBody) {
        const players = [
            { name: "Cypher_X", score: 9850 },
            { name: "NeonGhost", score: 8720 },
            { name: "VoidRunner", score: 7500 },
            { name: "Static_Shock", score: 6200 },
            { name: "ZeroDay", score: 5100 }
        ];

        leaderboardBody.innerHTML = players.map((player, index) => `
            <tr>
                <td>#${index + 1}</td>
                <td style="color: #00f2ff">${player.name}</td>
                <td>${player.score.toLocaleString()}</td>
            </tr>
        `).join('');
    }

    // Form Validation Logic
    const regForm = document.getElementById('registrationForm');
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const age = document.getElementById('age').value;
            const game = document.getElementById('gameSelect').value;
            const msg = document.getElementById('formMsg');

            if (username.length < 3) {
                showMsg("Codename too short", "red");
            } else if (age < 13) {
                showMsg("You must be 13 or older", "red");
            } else if (!game) {
                showMsg("Select a trial", "red");
            } else {
                showMsg(`Welcome to the Void, ${username}. Initializing...`, "#00f2ff");
                regForm.reset();
            }
        });
    }

    function showMsg(text, color) {
        const msg = document.getElementById('formMsg');
        msg.innerText = text;
        msg.style.color = color;
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // 1. COUNTDOWN TIMER (10 Minute Loop)
    let time = 600; // 10 minutes in seconds
    const countdownEl = document.getElementById('countdown');

    if (countdownEl) {
        setInterval(() => {
            const minutes = Math.floor(time / 60);
            let seconds = time % 60;
            seconds = seconds < 10 ? '0' + seconds : seconds;
            countdownEl.innerHTML = `${minutes}:${seconds}`;
            if (time > 0) time--;
            else countdownEl.innerHTML = "PROTOCOL FAILED";
        }, 1000);
    }

    // 2. DARK/LIGHT THEME TOGGLE
    const themeToggle = document.getElementById('theme-toggle');
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const targetTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', targetTheme);
        themeToggle.innerHTML = targetTheme === 'light' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    });

    // 3. MINI QUIZ LOGIC
    const questions = [
        { q: "A hunter is tracking you. What do you do?", a: ["Hide in the Void", "Face them head-on", "Set a trap"], correct: 0 },
        { q: "Oxygen is at 5%. Your suit is torn. Priority?", a: ["Find tape", "Patch with Bio-gel", "Pray"], correct: 1 }
    ];

    let currentQ = 0;
    let score = 0;

    window.loadQuestion = () => {
        const qText = document.getElementById('question-text');
        const btnContainer = document.getElementById('answer-buttons');
        if (!qText) return;

        const currentData = questions[currentQ];
        qText.innerText = currentData.q;
        btnContainer.innerHTML = '';

        currentData.a.forEach((ans, index) => {
            const btn = document.createElement('button');
            btn.innerText = ans;
            btn.classList.add('quiz-btn');
            btn.onclick = () => checkAnswer(index);
            btnContainer.appendChild(btn);
        });
    };

    function checkAnswer(index) {
        if (index === questions[currentQ].correct) score++;
        currentQ++;
        if (currentQ < questions.length) {
            loadQuestion();
        } else {
            document.getElementById('question-box').classList.add('hidden');
            document.getElementById('quiz-result').classList.remove('hidden');
            document.getElementById('score-display').innerText = `Success Rate: ${(score / questions.length) * 100}%`;
        }
    }

    window.resetQuiz = () => {
        currentQ = 0; score = 0;
        document.getElementById('question-box').classList.remove('hidden');
        document.getElementById('quiz-result').classList.add('hidden');
        loadQuestion();
    };

    loadQuestion();

    // 4. ANIMATED LEADERBOARD
    const leaderboardBody = document.getElementById('leaderboardBody');
    if (leaderboardBody) {
        const players = [
            { name: "Cypher_X", score: 9850 },
            { name: "NeonGhost", score: 8720 },
            { name: "VoidRunner", score: 7500 },
            { name: "Static_Shock", score: 6200 },
            { name: "ZeroDay", score: 5100 }
        ].sort((a,b) => b.score - a.score);

        leaderboardBody.innerHTML = players.map((p, i) => `
            <tr style="animation-delay: ${i * 0.1}s">
                <td>#${i + 1}</td>
                <td style="color: var(--primary-cyan)">${p.name}</td>
                <td>${p.score.toLocaleString()}</td>
            </tr>
        `).join('');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    const leaderboardBody = document.getElementById('leaderboardBody');

    if (leaderboardBody) {
        // Player Data
        const players = [
            { name: "Cypher_X", score: 9850 },
            { name: "NeonGhost", score: 8720 },
            { name: "VoidRunner", score: 7500 },
            { name: "Static_Shock", score: 6200 },
            { name: "ZeroDay", score: 5100 }
        ];

        // 1. Sort correctly (Highest score first)
        const sortedPlayers = players.sort((a, b) => b.score - a.score);

        // 2. Clear and Display data clearly
        leaderboardBody.innerHTML = sortedPlayers.map((player, index) => `
            <tr style="animation-delay: ${index * 0.1}s">
                <td>#${index + 1}</td>
                <td style="color: var(--primary-cyan); font-weight: bold;">${player.name}</td>
                <td>${player.score.toLocaleString()} PTS</td>
            </tr>
        `).join('');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // QUIZ DATA
    const questions = [
        { q: "A hunter is tracking you. What is your first move?", a: ["Hide in the Void", "Set a tactical trap", "Flash-bang and run"], correct: 1 },
        { q: "Energy levels at 5%. Suit integrity failing. Priority?", a: ["Search for Power Cell", "Seal the suit breach", "Abandon mission"], correct: 0 },
        { q: "You encounter a rogue AI. How do you respond?", a: ["Attempt to hack", "Overload its core", "Deceive it"], correct: 2 }
    ];

    let currentQ = 0;
    let score = 0;

    const startBtn = document.getElementById('start-quiz-btn');
    const startView = document.getElementById('quiz-start-view');
    const activeView = document.getElementById('quiz-active-view');
    const resultView = document.getElementById('quiz-result');

    // 1. CLICK BUTTON TO START QUIZ
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            startView.classList.add('hidden');
            activeView.classList.remove('hidden');
            loadQuestion();
        });
    }

    // 2. LOAD QUESTION INTO CARD
    function loadQuestion() {
        const qText = document.getElementById('question-text');
        const btnContainer = document.getElementById('answer-buttons');
        const progressFill = document.getElementById('progress-fill');

        const currentData = questions[currentQ];
        qText.innerText = currentData.q;
        btnContainer.innerHTML = '';

        // Update Progress Bar
        const progress = ((currentQ) / questions.length) * 100;
        progressFill.style.width = `${progress}%`;

        currentData.a.forEach((ans, index) => {
            const btn = document.createElement('button');
            btn.innerText = ans;
            btn.classList.add('quiz-btn');
            btn.onclick = () => checkAnswer(index);
            btnContainer.appendChild(btn);
        });
    }

    // 3. CHECK ANSWER & PROGRESS
    function checkAnswer(index) {
        if (index === questions[currentQ].correct) score++;
        
        currentQ++;
        if (currentQ < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }

    function showResults() {
        activeView.classList.add('hidden');
        resultView.classList.remove('hidden');
        document.getElementById('progress-fill').style.width = '100%';
        document.getElementById('score-display').innerText = `COMBAT READINESS: ${(score / questions.length) * 100}%`;
    }

    // 4. RESET QUIZ
    window.resetQuiz = () => {
        currentQ = 0;
        score = 0;
        resultView.classList.add('hidden');
        startView.classList.remove('hidden');
    };
});

document.addEventListener('DOMContentLoaded', () => {
    const leaderboardBody = document.getElementById('leaderboardBody');

    if (leaderboardBody) {
        const players = [
            { name: "Cypher_X", score: 9850 },
            { name: "NeonGhost", score: 8720 },
            { name: "VoidRunner", score: 7500 },
            { name: "Static_Shock", score: 6200 },
            { name: "ZeroDay", score: 5100 }
        ];

        // Sort Highest to Lowest
        const sorted = players.sort((a, b) => b.score - a.score);

        // Inject HTML
        leaderboardBody.innerHTML = sorted.map((player, index) => `
            <tr>
                <td>#${index + 1}</td>
                <td class="cyan-name">${player.name}</td>
                <td>${player.score.toLocaleString()} PTS</td>
            </tr>
        `).join('');

        // Trigger staggered reveal animation
        const rows = leaderboardBody.querySelectorAll('tr');
        rows.forEach((row, i) => {
            setTimeout(() => {
                row.classList.add('show');
            }, i * 150); // 150ms gap between each row appearing
        });
    }
});