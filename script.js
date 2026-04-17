document.addEventListener('DOMContentLoaded', () => {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    const markReadBtn = document.getElementById('markRead');

        // 1. Sidebar Toggle Logic (Open/Close)
    const toggleSidebar = () => {
        sidebar.classList.toggle('active');
    };

    const closeSidebar = () => {
        sidebar.classList.remove('active');
    };

        // Open/Toggle with Button
    sidebarCollapse.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
    });

        // Close when clicking the Overlay (Backdrop)
    overlay.addEventListener('click', closeSidebar);

        // Close when clicking any link inside the sidebar (on mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 992) {
                closeSidebar();
            }
        });
    });

        // 2. Mark as Read Functionality
    if (markReadBtn) {
        markReadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const unreadItems = document.querySelectorAll('.list-group-item.bg-light');
            unreadItems.forEach(item => item.classList.remove('bg-light'));
            alert('All feeds have been marked as read.');
        });
    }

    
});