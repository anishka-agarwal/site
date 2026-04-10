// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Adjust for sticky header
                behavior: 'smooth'
            });
        }
    });
});

// Add a little parallax-like effect to the hero highlight on mouse move
const highlight = document.querySelector('.highlight');
if (highlight) {
    document.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;
        
        highlight.style.boxShadow = `${8 + x}px ${8 + y}px 0px #000`;
    });
}

// Log a fun message to the console
console.log("%c ANISHKA'S BOLD BLOG %c Stay Vibrant! ", 
    "background: #00ff00; color: #000; font-weight: bold; padding: 5px; border: 2px solid #000;", 
    "background: #ff00ff; color: #fff; font-weight: bold; padding: 5px; border: 2px solid #000;");
