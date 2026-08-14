// Simple interaction logic for shop items
document.addEventListener('DOMContentLoaded', function() {
    
    // Target all view details links
    const detailButtons = document.querySelectorAll('.btn-secondary');
    
    detailButtons.forEach(function(button) {
        button.addEventListener('click', function(e) {
            const productName = this.parentElement.querySelector('h3').innerText;
            console.log('User navigated to product: ' + productName);
        });
    });

    // Smooth scroll for hero CTA button
    const ctaButton = document.querySelector('.btn-primary');
    if (ctaButton) {
        ctaButton.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    }
});
