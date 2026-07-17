window.addEventListener('load', () => {
    const tabs = document.querySelectorAll('.tab-btn');
    const cards = document.querySelectorAll('.showcase-card');

    if (tabs.length > 0 && cards.length > 0) {
        tabs[0].classList.add('active');
        cards.forEach((card, index) => {
            card.style.display = index === 0 ? 'block' : 'none';
        });
    }

    tabs.forEach((tab, index) => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            cards.forEach((card, cardIndex) => {
                card.style.display = index === cardIndex ? 'block' : 'none';
            });
        });
    });
});
