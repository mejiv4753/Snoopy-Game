document.addEventListener('DOMContentLoaded', () => {
    const contentArea = document.getElementById('content-area');
    const showQuizButton = document.getElementById('showQuiz');
    const showMemoramaButton = document.getElementById('showMemorama');

    // --- QUIZ ---
    const quizQuestions = [
        {
            question: "¿Qué harías en un día libre?",
            options: [
                "Escribir una gran novela en el tejado",
                "Tocar el piano con Schroeder",
                "Jugar béisbol con los amigos",
                "Disfrazarme y tener aventuras"
            ]
        },
        {
            question: "Tu frase favorita sería:",
            options: [
                "¡Maldición!",
                "La felicidad es un perro caliente",
                "¡Qué grande es el mundo!",
                "Zzz... (dormir la siesta)"
            ]
        },
        {
            question: "Tu comida preferida:",
            options: [
                "Pizza de pepperoni",
                "Galletas de chocolate",
                "Perritos calientes",
                "Huesos de galleta (¡sí, de verdad!)"
            ]
        },
        {
            question: "Tu actividad ideal:",
            options: [
                "Filosofar sobre la vida",
                "Practicar deporte",
                "Tocar música",
                "Bailar felizmente"
            ]
        }
    ];

    const quizResults = {
        "Charlie Brown": "Eres Charlie Brown: Un líder resiliente con gran corazón. Aunque las cosas no siempre te salgan bien, nunca te rindes y siempre cuidas de tus amigos.",
        "Snoopy": "¡Eres Snoopy! Un soñador creativo y aventurero. Te encanta imaginar, bailar y vivir grandes aventuras desde tu caseta.",
        "Lucy": "Eres Lucy Van Pelt: Práctica, directa y un poco mandona. Eres la psicóloga del barrio y siempre tienes una opinión (¡y no te la callas!).",
        "Linus": "Eres Linus: El filósofo sabio del grupo. Siempre con tu manta de seguridad, eres reflexivo y el más sensato de todos."
    };

    // --- MEMORAMA ---
    const memoramaCards = [
        { id: 1, name: "snoopy", image: "images/S1.png" },
        { id: 2, name: "charlie", image: "images/S2.png" },
        { id: 3, name: "lucy", image: "images/S3.png" },
        { id: 4, name: "linus", image: "images/S4.png" },
        { id: 5, name: "woodstock", image: "images/S5.jpg" },
        { id: 6, name: "schroeder", image: "images/S6.jpg" },
        { id: 7, name: "sally", image: "images/S7.jpg" },
        { id: 8, name: "pigpen", image: "images/S8.jpg" }
    ];

    // --- HTML Templates ---
    const getQuizHTML = () => `
        <div id="quiz-section">
            <h2>🧠 El Gran Quiz Peanuts: ¿Quién Eres?</h2>
            <p>¡Responde y descubre si eres un escritor en el tejado, un filósofo o un niño de gran corazón!</p>
            <div id="quiz-container">
                <div id="question-container"></div>
                <div id="options-container"></div>
                <button id="next-question" class="btn quiz-btn" style="display: none;">Siguiente Pregunta</button>
                <div id="result-container"></div>
            </div>
        </div>
    `;

    const getMemoramaHTML = () => `
        <div id="memorama-section">
            <h2>🐾 Memorama de Peanuts</h2>
            <p>Encuentra todos los pares de imagenes de snoopy</p>
            <div class="game-info">
                <div>Intentos: <span id="attempts">0</span></div>
                <div>Pares encontrados: <span id="pairs-found">0</span>/8</div>
                <button id="restart-game" class="btn memorama-btn">Reiniciar Juego</button>
            </div>
            <div id="game-board" class="game-board"></div>
            <div id="game-message"></div>
        </div>
    `;

    // --- Quiz Logic ---
    let currentQuestion = 0;
    let userAnswers = [];

    function initQuiz() {
        currentQuestion = 0;
        userAnswers = [];
        showQuestion();
        
        const nextButton = document.getElementById('next-question');
        nextButton.addEventListener('click', nextQuestion);
    }

    function showQuestion() {
        const questionContainer = document.getElementById('question-container');
        const optionsContainer = document.getElementById('options-container');
        const resultContainer = document.getElementById('result-container');
        const nextButton = document.getElementById('next-question');

        resultContainer.innerHTML = '';
        nextButton.style.display = 'none';

        if (currentQuestion >= quizQuestions.length) {
            showResult();
            return;
        }

        const question = quizQuestions[currentQuestion];
        questionContainer.innerHTML = `<h3>Pregunta ${currentQuestion + 1}: ${question.question}</h3>`;
        
        optionsContainer.innerHTML = '';
        question.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.addEventListener('click', () => selectAnswer(index));
            optionsContainer.appendChild(button);
        });
    }

    function selectAnswer(answerIndex) {
        userAnswers.push(answerIndex);
        const nextButton = document.getElementById('next-question');
        nextButton.style.display = 'block';
        
        // Deshabilitar botones después de seleccionar
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.disabled = true;
        });
    }

    function nextQuestion() {
        currentQuestion++;
        showQuestion();
    }

    function showResult() {
        const questionContainer = document.getElementById('question-container');
        const optionsContainer = document.getElementById('options-container');
        const resultContainer = document.getElementById('result-container');
        const nextButton = document.getElementById('next-question');

        questionContainer.innerHTML = '<h3>¡Quiz Completado!</h3>';
        optionsContainer.innerHTML = '';
        nextButton.style.display = 'none';

        // Lógica simple para determinar el personaje (basado en respuestas)
        const characterScores = {
            "Charlie Brown": 0,
            "Snoopy": 0,
            "Lucy": 0,
            "Linus": 0
        };

        userAnswers.forEach((answer, index) => {
            if (index === 0) {
                // Pregunta 1: ¿Qué harías en un día libre?
                const characters = ["Snoopy", "Linus", "Charlie Brown", "Lucy"];
                characterScores[characters[answer]]++;
            } else if (index === 1) {
                // Pregunta 2: Frase favorita
                const characters = ["Charlie Brown", "Snoopy", "Lucy", "Linus"];
                characterScores[characters[answer]]++;
            } else if (index === 2) {
                // Pregunta 3: Comida preferida
                const characters = ["Lucy", "Snoopy", "Charlie Brown", "Linus"];
                characterScores[characters[answer]]++;
            } else if (index === 3) {
                // Pregunta 4: Actividad ideal
                const characters = ["Linus", "Charlie Brown", "Schroeder", "Snoopy"];
                characterScores[characters[answer]]++;
            }
        });

        // Encontrar el personaje con mayor puntuación
        let maxScore = -1;
        let resultCharacter = "Charlie Brown";
        
        for (const [character, score] of Object.entries(characterScores)) {
            if (score > maxScore) {
                maxScore = score;
                resultCharacter = character;
            }
        }

        resultContainer.innerHTML = `
            <div class="quiz-result">
                <h3>¡Eres ${resultCharacter}!</h3>
                <p>${quizResults[resultCharacter]}</p>
                <button id="retry-quiz" class="btn quiz-btn">Hacer el Quiz de Nuevo</button>
            </div>
        `;

        document.getElementById('retry-quiz').addEventListener('click', () => {
            initQuiz();
        });
    }

    // --- Memorama Logic ---
    let gameCards = [];
    let flippedCards = [];
    let attempts = 0;
    let pairsFound = 0;
    let canFlip = true;

    function initMemorama() {
        gameCards = [...memoramaCards, ...memoramaCards]
            .map((card, index) => ({ ...card, uniqueId: index }))
            .sort(() => Math.random() - 0.5);
        
        flippedCards = [];
        attempts = 0;
        pairsFound = 0;
        canFlip = true;

        renderGameBoard();
        updateGameInfo();

        document.getElementById('restart-game').addEventListener('click', initMemorama);
    }

    function renderGameBoard() {
        const gameBoard = document.getElementById('game-board');
        gameBoard.innerHTML = '';

        gameCards.forEach(card => {
            const cardElement = document.createElement('div');
            cardElement.className = 'memory-card';
            cardElement.dataset.id = card.uniqueId;
            cardElement.dataset.name = card.name;
            
            cardElement.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">?</div>
                    <div class="card-back">
                        <img src="${card.image}" alt="${card.name}" class="card-image">
                    </div>
                </div>
            `;
            
            cardElement.addEventListener('click', () => flipCard(cardElement));
            gameBoard.appendChild(cardElement);
        });
    }

    function flipCard(cardElement) {
        if (!canFlip || cardElement.classList.contains('flipped') || flippedCards.length >= 2) {
            return;
        }

        cardElement.classList.add('flipped');
        flippedCards.push(cardElement);

        if (flippedCards.length === 2) {
            canFlip = false;
            attempts++;
            updateGameInfo();
            checkForMatch();
        }
    }

    function checkForMatch() {
        const [card1, card2] = flippedCards;
        const isMatch = card1.dataset.name === card2.dataset.name;

        if (isMatch) {
            pairsFound++;
            flippedCards = [];
            canFlip = true;
            updateGameInfo();
            checkGameWin();
        } else {
            setTimeout(() => {
                card1.classList.remove('flipped');
                card2.classList.remove('flipped');
                flippedCards = [];
                canFlip = true;
            }, 1000);
        }
    }

    function updateGameInfo() {
        document.getElementById('attempts').textContent = attempts;
        document.getElementById('pairs-found').textContent = pairsFound;
    }

 function checkGameWin() {
    if (pairsFound === memoramaCards.length) {
        const message = document.getElementById('game-message');
        let performanceMessage = "";
        
        // Determinar el mensaje según el número de intentos
        if (attempts <= 16) {
            performanceMessage = "Ni tu ilusionada con tu crush lo hizo tan rápido";
        } else if (attempts <= 20) {
            performanceMessage = "¡Excelente!";
        } else if (attempts <= 24) {
            performanceMessage = "¡Muy bien! Aceptable";
        } else if (attempts <= 28) {
            performanceMessage = "¡Bien hecho! snoopy lo haría mejor";
        } else if (attempts <= 32) {
            performanceMessage = "¡Buen intento! muy lent@ pa";
        } else {
            performanceMessage = "¡Sigue intentándolo! date de baja we";
        }
        
        message.innerHTML = `
            <div class="win-message">
                <h3>¡Felicidades! 🎉</h3>
                <p>Completaste el memorama en ${attempts} intentos</p>
                <p>${performanceMessage}</p>
                <p>¡Felices 23 añotes! 🥳</p>
            </div>
        `;
    }
}

    // Función para preload de imágenes (opcional)
    function preloadImages() {
        memoramaCards.forEach(card => {
            const img = new Image();
            img.src = card.image;
        });
    }

    // Preload imágenes al cargar la página
    preloadImages();

    // --- Event Listeners for Main Buttons ---
    showQuizButton.addEventListener('click', () => {
        contentArea.innerHTML = getQuizHTML();
        initQuiz();
        console.log("Se ha cargado la sección del Quiz.");
    });

    showMemoramaButton.addEventListener('click', () => {
        contentArea.innerHTML = getMemoramaHTML();
        initMemorama();
        console.log("Se ha cargado la sección del Memorama.");
    });

    // Initial content
    contentArea.innerHTML = `
        <div class="welcome-message">
            <h3>Feliz cumpleaños 23, que te la pases bien y disfrutes de tú día.🐾</h3>
        </div>
    `;
});