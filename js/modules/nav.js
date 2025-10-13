export function nav(event) {
   // Mobile menu toggle
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.querySelector('.mobile-menu-icon');
    const menuClose = document.querySelector('.mobile-menu-close');

    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function() {
            mobileMenu.classList.toggle('hidden');
            menuIcon.classList.toggle('hidden');
            menuClose.classList.toggle('hidden');
        });
    }

    // Mobile submenu toggles
    const mobileSubmenuButtons = document.querySelectorAll('.mobile-submenu-button');
    
    mobileSubmenuButtons.forEach(button => {
        button.addEventListener('click', function() {
            const submenu = this.nextElementSibling;
            const arrow = this.querySelector('svg');
            
            // Toggle submenu
            submenu.classList.toggle('hidden');
            
            // Rotate arrow
            if (submenu.classList.contains('hidden')) {
                arrow.style.transform = 'rotate(0deg)';
            } else {
                arrow.style.transform = 'rotate(180deg)';
            }
        });
    });  
}
