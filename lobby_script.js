/* WOOKLAND - Lobby Page Script */

document.addEventListener('DOMContentLoaded', () => {
    const roomCards = document.querySelectorAll('.room-card');
    const progressText = document.getElementById('progress-text');

    // 완료 상태 불러오기
    const completedRooms = JSON.parse(localStorage.getItem('wookland_completed') || '[]');

    // 완료 상태 표시 및 진행률 업데이트
    function updateProgress() {
        let completedCount = 0;

        roomCards.forEach(card => {
            const roomName = card.dataset.room;
            if (completedRooms.includes(roomName)) {
                card.classList.add('completed');
                completedCount++;
            }
        });

        progressText.textContent = `${completedCount} / 5 완료`;

        // 모든 방 완료 시 final 페이지로 이동
        if (completedCount === 5) {
            setTimeout(() => {
                window.location.href = 'final.html';
            }, 1000);
        }
    }

    // 방 카드 클릭 이벤트
    roomCards.forEach(card => {
        card.addEventListener('click', () => {
            const roomName = card.dataset.room;
            window.location.href = `${roomName}.html`;
        });
    });

    // 초기화
    updateProgress();
});
