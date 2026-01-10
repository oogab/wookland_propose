document.addEventListener('DOMContentLoaded', () => {
    const tumblers = document.querySelectorAll('.tumbler');
    const submitButton = document.getElementById('submit-button');
    const resultMessage = document.getElementById('result-message');

    const correctAnswer = '0929';
    let currentCode = [0, 0, 0, 0];

    tumblers.forEach((tumbler, tumblerIndex) => {
        // Initialize display
        tumbler.textContent = currentCode[tumblerIndex];
        tumbler.dataset.digitIndex = tumblerIndex;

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

    submitButton.addEventListener('click', () => {
        const userAnswer = currentCode.join('');

        if (userAnswer === correctAnswer) {
            resultMessage.textContent = 'Congratulations! You have solved all the puzzles.';
            resultMessage.style.color = '#27ae60'; // Green for success
        } else {
            resultMessage.textContent = 'Incorrect. Please check the clues again.';
            resultMessage.style.color = '#c0392b'; // Red for failure
        }
    });
});
