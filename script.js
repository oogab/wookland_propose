/* WOOKLAND - Title Page Script */

document.addEventListener('DOMContentLoaded', () => {
    let isNavigating = false;

    const navigateToEntry = () => {
        if (isNavigating) return;
        isNavigating = true;

        // Add fade out effect
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '0';

        setTimeout(() => {
            window.location.href = 'entry.html';
        }, 500);
    };

    // Navigate on any click or touch
    document.body.addEventListener('click', navigateToEntry);
    document.body.addEventListener('touchstart', navigateToEntry);

    // Navigate on any key press
    document.addEventListener('keydown', navigateToEntry);
});
