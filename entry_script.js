/* WOOKLAND - Entry Page Script */

document.addEventListener('DOMContentLoaded', () => {
    const tumblers = document.querySelectorAll('.tumbler');
    const submitButton = document.getElementById('submit-button');
    const resultMessage = document.getElementById('result-message');
    const hintBtn = document.getElementById('hint-btn');
    const hintModal = document.getElementById('hint-modal');
    const modalClose = document.querySelector('.modal-close');
    const showAnswerBtn = document.getElementById('show-answer-btn');
    const answerText = document.getElementById('answer-text');

    const correctAnswer = '0808';
    let currentCode = [0, 0, 0, 0];

    // 힌트 모달 열기
    hintBtn.addEventListener('click', () => {
        hintModal.classList.add('show');
    });

    // 힌트 모달 닫기 (X 버튼)
    modalClose.addEventListener('click', () => {
        hintModal.classList.remove('show');
    });

    // 힌트 모달 닫기 (배경 클릭)
    hintModal.addEventListener('click', (e) => {
        if (e.target === hintModal) {
            hintModal.classList.remove('show');
            resetAnswer();
        }
    });

    // 모달 닫을 때 정답 숨기기
    modalClose.addEventListener('click', () => {
        resetAnswer();
    });

    // 정답 보기 버튼
    showAnswerBtn.addEventListener('click', () => {
        showAnswerBtn.style.display = 'none';
        answerText.style.display = 'block';
    });

    // 정답 초기화 함수
    function resetAnswer() {
        showAnswerBtn.style.display = 'block';
        answerText.style.display = 'none';
    }

    // Tumbler click handler
    tumblers.forEach((tumbler) => {
        tumbler.addEventListener('click', () => {
            const digitIndex = parseInt(tumbler.dataset.digitIndex, 10);

            // Increment digit and loop from 9 to 0
            currentCode[digitIndex] = (currentCode[digitIndex] + 1) % 10;

            // Update display
            tumbler.textContent = currentCode[digitIndex];

            // Trigger animation
            tumbler.classList.remove('spinning');
            setTimeout(() => {
                tumbler.classList.add('spinning');
            }, 0);
        });

        // Clear animation class after it finishes
        tumbler.addEventListener('animationend', () => {
            tumbler.classList.remove('spinning');
        });
    });

    // Submit button handler
    submitButton.addEventListener('click', () => {
        const userAnswer = currentCode.join('');

        if (userAnswer === correctAnswer) {
            resultMessage.textContent = 'Welcome to WOOKLAND!';
            resultMessage.style.color = '#9DA86B'; // Pistachio - success color

            // Navigate to lobby after a short delay
            setTimeout(() => {
                window.location.href = 'lobby.html';
            }, 1500);
        } else {
            resultMessage.textContent = 'Try again!';
            resultMessage.style.color = '#E8806A'; // Strawberry - error color

            // Shake animation for wrong answer
            const lockContainer = document.getElementById('lock-container');
            lockContainer.style.animation = 'shake 0.5s ease-in-out';
            setTimeout(() => {
                lockContainer.style.animation = '';
            }, 500);
        }
    });
});

// Add shake animation via JS (for wrong answers)
const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        20%, 60% { transform: translateX(-10px); }
        40%, 80% { transform: translateX(10px); }
    }
`;
document.head.appendChild(style);
