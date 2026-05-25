document.getElementById('generate-btn').addEventListener('click', generateLottoNumbers);
document.getElementById('login-btn').addEventListener('click', () => {
    alert('로그인 기능은 현재 준비 중입니다!');
});

// Theme Toggle Logic
const themeToggle = document.getElementById('theme-toggle');
const body = document.documentElement;

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    body.setAttribute('data-theme', savedTheme);
    updateThemeButton(savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    body.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeButton(newTheme);
});

function updateThemeButton(theme) {
    themeToggle.textContent = theme === 'dark' ? '☀️ Light Mode' : '🌙 Dark Mode';
}

function generateLottoNumbers() {
    const balls = document.querySelectorAll('.ball');
    const numbers = [];

    // Reset balls
    balls.forEach(ball => {
        ball.textContent = '?';
        ball.className = 'ball';
    });

    // Generate 6 unique numbers between 1 and 45
    while (numbers.length < 6) {
        const rand = Math.floor(Math.random() * 45) + 1;
        if (!numbers.includes(rand)) {
            numbers.push(rand);
        }
    }

    // Sort numbers
    numbers.sort((a, b) => a - b);

    // Display numbers with animation
    numbers.forEach((num, index) => {
        setTimeout(() => {
            const ball = balls[index];
            ball.textContent = num;
            ball.classList.add('active');
            ball.classList.add(getRangeClass(num));
        }, index * 200); // Staggered appearance
    });
}

function getRangeClass(num) {
    if (num <= 10) return 'range-1-10';
    if (num <= 20) return 'range-11-20';
    if (num <= 30) return 'range-21-30';
    if (num <= 40) return 'range-31-40';
    return 'range-41-45';
}
