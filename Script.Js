 const icons = ['🍎','🍌','🍇','🍒','🍍','🥝','🍉','🍑'];
    let cards = [];
    let flippedCards = [];
    let matchedCards = [];

    function shuffle(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    function createBoard() {
        const board = document.getElementById('gameBoard');
        board.innerHTML = '';
        const gameCards = shuffle([...icons, ...icons]);

        gameCards.forEach(icon => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <div class="card-inner">
                    <div class="card-front">${icon}</div>
                    <div class="card-back"></div>
                </div>
            `;
            card.addEventListener('click', () => flipCard(card, icon));
            board.appendChild(card);
        });
    }

    function flipCard(card, icon) {
        if (flippedCards.length === 2 || card.classList.contains('flipped') || matchedCards.includes(icon)) return;

        card.classList.add('flipped');
        flippedCards.push({ card, icon });

        if (flippedCards.length === 2) {
            checkMatch();
        }
    }

    function checkMatch() {
        const [first, second] = flippedCards;

        if (first.icon === second.icon) {
            matchedCards.push(first.icon);
            flippedCards = [];
        } else {
            setTimeout(() => {
                first.card.classList.remove('flipped');
                second.card.classList.remove('flipped');
                flippedCards = [];
            }, 1000);
        }
    }

    function restartGame() {
        flippedCards = [];
        matchedCards = [];
        createBoard();
    }

    createBoard();