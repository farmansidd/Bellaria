document.addEventListener("DOMContentLoaded", function() {
    // Function to load a component
    function loadComponent(id, file, callback) {
        fetch(file)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`Failed to load ${file}: ${response.statusText}`);
                }
                return response.text();
            })
            .then(html => {
                document.getElementById(id).outerHTML = html;
                if (callback) callback();
            })
            .catch(error => console.error(error));
    }

    // Function to highlight the active link
    function highlightActiveLink() {
        const currentUrl = window.location.href;
        const navLinks = document.querySelectorAll('.main-menu .navigation li a');

        navLinks.forEach(link => {
            // Remove existing current class if it was hardcoded (clean state)
            link.parentElement.classList.remove('current');

            const href = link.getAttribute('href');
            // Check if the current URL contains the link's href
            // We use includes because href might be relative "index.html" and location is absolute
            // Also exclude "#" links to avoid false positives
            if (href && href !== '#' && currentUrl.includes(href)) {
                link.parentElement.classList.add('current');
                // Also add current to the parent dropdown if it exists
                if (link.parentElement.parentElement.classList.contains('navigation') === false) {
                     // This is a sub-menu item, highlight parent
                     const parentLi = link.parentElement.parentElement.parentElement;
                     if (parentLi.tagName === 'LI') {
                         parentLi.classList.add('current');
                     }
                }
            } else if ((currentUrl.endsWith('/') || currentUrl.endsWith('/index.html')) && href === 'index.html') {
                 // Special case for root/index
                 link.parentElement.classList.add('current');
            }
        });
    }

    // Load Header and then initialize scripts if needed
    loadComponent("header-placeholder", "components/header.html", function() {
        highlightActiveLink();
        
        // Re-initialize custom scripts that depend on the header elements
        // If 'script.js' has an init function, we might need to call it. 
        // For now, we hope script.js relies on document delegation or we might need to reload it.
        // However, standard theme scripts often run on $(document).ready. 
        // Since we are loading async, we might miss the event. 
        // A simple trick is to trigger a custom event or re-run specific logic.
        
        // Dispatch an event that script.js *could* listen to (if we modified script.js)
        window.dispatchEvent(new Event('headerLoaded'));
        
        // Re-run sticky header logic if it's in a global function, or if it uses delegation it's fine.
        // Looking at typical themes, we might need to manually re-init sticky header.
        // For now, let's see if it works naturally or if the sticky header script needs a kick.
    });

    // Load Footer
    loadComponent("footer-placeholder", "components/footer.html");
});
