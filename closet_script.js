/* WOOKLAND - Closet Page Script */

document.addEventListener('DOMContentLoaded', () => {
    const tumblers = document.querySelectorAll('.tumbler');
    const submitButton = document.getElementById('submit-button');
    const resultMessage = document.getElementById('result-message');
    const hintBtn = document.getElementById('hint-btn');
    const hintModal = document.getElementById('hint-modal');
    const modalClose = document.querySelector('.modal-close');
    const showAnswerBtn = document.getElementById('show-answer-btn');
    const answerText = document.getElementById('answer-text');

    const correctAnswer = '0117';
    let currentCode = [0, 0, 0, 0];

    // 힌트 모달 열기
    hintBtn.addEventListener('click', () => {
        hintModal.classList.add('show');
    });

    // 힌트 모달 닫기 (X 버튼)
    modalClose.addEventListener('click', () => {
        hintModal.classList.remove('show');
        resetAnswer();
    });

    // 힌트 모달 닫기 (배경 클릭)
    hintModal.addEventListener('click', (e) => {
        if (e.target === hintModal) {
            hintModal.classList.remove('show');
            resetAnswer();
        }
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

            currentCode[digitIndex] = (currentCode[digitIndex] + 1) % 10;
            tumbler.textContent = currentCode[digitIndex];

            tumbler.classList.remove('spinning');
            setTimeout(() => {
                tumbler.classList.add('spinning');
            }, 0);
        });

        tumbler.addEventListener('animationend', () => {
            tumbler.classList.remove('spinning');
        });
    });

    // Submit button handler
    submitButton.addEventListener('click', () => {
        const userAnswer = currentCode.join('');

        if (userAnswer === correctAnswer) {
            resultMessage.textContent = '정답입니다!';
            resultMessage.style.color = '#9DA86B';

            // 완료 상태 저장
            const completedRooms = JSON.parse(localStorage.getItem('wookland_completed') || '[]');
            if (!completedRooms.includes('closet')) {
                completedRooms.push('closet');
                localStorage.setItem('wookland_completed', JSON.stringify(completedRooms));
            }

            // lobby로 이동
            setTimeout(() => {
                window.location.href = 'lobby.html';
            }, 1500);
        } else {
            resultMessage.textContent = '다시 생각해보세요!';
            resultMessage.style.color = '#E8806A';
        }
    });
});
