// script.js

document.addEventListener("DOMContentLoaded", function() {
    
    // 1. Smooth Scrolling for anchor links
    // Select all links with hashes
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Calculate header offset for fixed navbar
                const headerOffset = 70; 
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // 2. Auto-close mobile menu on click
    // Get all nav links
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');
    // Get the navbar collapse element
    const navbarCollapse = document.querySelector('.navbar-collapse');
    // Initialize Bootstrap collapse instance
    if (navbarCollapse) {
        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {toggle: false});
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Check if menu is actually open on mobile before trying to close
                if (navbarCollapse.classList.contains('show')) {
                    bsCollapse.hide();
                }
            });
        });
    }

    // 3. (Optional) Active Link Highlighting on Scroll
    // This changes the active menu item as you scroll down the page
    const sections = document.querySelectorAll("section");
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Offset of 150px to trigger highlight slightly before reaching the exact top
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

});