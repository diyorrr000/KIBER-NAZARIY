document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('questions-container');
    const searchInput = document.getElementById('searchInput');
    const totalCountSpan = document.getElementById('total-count');
    const loader = document.getElementById('loader');

    // Simulate loading delay for effect
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500);

    // Initial Render
    renderQuestions(qaData);

    // Search Event Listener
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredData = qaData.filter(item =>
            item.question.toLowerCase().includes(searchTerm) ||
            item.id.toString().includes(searchTerm)
        );
        renderQuestions(filteredData);
    });

    function renderQuestions(data) {
        container.innerHTML = '';
        totalCountSpan.textContent = data.length;

        if (data.length === 0) {
            container.innerHTML = '<div style="text-align:center; padding: 20px; color: #888;">Hech narsa topilmadi.</div>';
            return;
        }

        data.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            // Add staggered animation delay
            card.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.05}s`;
            card.style.opacity = '0'; // Start hidden for animation

            const header = document.createElement('div');
            header.className = 'card-header';
            header.innerHTML = `
                <span class="question-number">#${item.id}</span>
                <span class="question-text">${item.question}</span>
                <i class="fa-solid fa-chevron-down toggle-icon"></i>
            `;

            const body = document.createElement('div');
            body.className = 'card-body';
            body.innerHTML = `
                <div class="answer-content">
                    ${item.answer}
                </div>
            `;

            // Toggle Logic
            header.addEventListener('click', () => {
                const isActive = card.classList.contains('active');

                // Close all others
                document.querySelectorAll('.card.active').forEach(c => {
                    c.classList.remove('active');
                });

                // Toggle current if it wasn't already active
                if (!isActive) {
                    card.classList.add('active');
                }
            });

            card.appendChild(header);
            card.appendChild(body);
            container.appendChild(card);
        });
    }

    // Add global keyframes for fade in if not present in CSS (adding here for safety)
    const styleSheet = document.createElement("style");
    styleSheet.innerText = `
        @keyframes fadeInUp {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(styleSheet);
});
