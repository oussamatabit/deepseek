   document.addEventListener('DOMContentLoaded', function() {
            const toggleButton = document.querySelector('.theme-toggle');
            const body = document.body;
            const thumb = document.querySelector('.toggle-thumb');
            
            // Check for saved theme preference or respect OS preference
            const savedTheme = localStorage.getItem('theme');
            const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            
            if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
                body.classList.add('dark-theme');
                thumb.style.transform = 'translateX(30px)';
                thumb.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                thumb.innerHTML = '<i class="fas fa-moon"></i>';
            }
            
            // Toggle theme on button click
            toggleButton.addEventListener('click', function() {
                body.classList.toggle('dark-theme');
                
                if (body.classList.contains('dark-theme')) {
                    localStorage.setItem('theme', 'dark');
                    thumb.style.transform = 'translateX(30px)';
                    thumb.innerHTML = '<i class="fas fa-sun"></i>';
                } else {
                    localStorage.setItem('theme', 'light');
                    thumb.style.transform = 'translateX(0)';
                    thumb.innerHTML = '<i class="fas fa-moon"></i>';
                }
            });
            
            // Add hover effect to cards using JS for additional interactivity
            const cards = document.querySelectorAll('.card');
            
            cards.forEach(card => {
                card.addEventListener('mouseenter', function() {
                    this.style.zIndex = '10';
                });
                
                card.addEventListener('mouseleave', function() {
                    this.style.zIndex = '1';
                });
            });
        });