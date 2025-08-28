
        const loginForm = document.getElementById('login-form');
        const signupForm = document.getElementById('signup-form');
        const toggleText = document.getElementById('toggle-text');
        const toggleLink = document.getElementById('toggle-link');

        toggleLink.addEventListener('click', function(e) {
            e.preventDefault();
            
            if (loginForm.style.display !== 'none') {
                // Switch to signup
                loginForm.style.display = 'none';
                signupForm.style.display = 'block';
                toggleText.textContent = 'Already have an account?';
                toggleLink.textContent = 'Login';
            } else {
                // Switch to login
                loginForm.style.display = 'block';
                signupForm.style.display = 'none';
                toggleText.textContent = "Don't have an account?";
                toggleLink.textContent = 'Sign up';
            }
        });
    

/* ===== INLINE JAVASCRIPT ===== */


    const adOverlay = document.getElementById('ad-popup-overlay' );
    const closeBtn = document.getElementById('ad-popup-close-btn');

    // Function to show the popup and blur the background
    function showAdPopup() {
        if (adOverlay) {
            document.body.classList.add('ad-popup-active'); // Add class to body for blur
            adOverlay.classList.add('visible');
        }
    }

    // Function to hide the popup and remove the blur
    function hideAdPopup() {
        if (adOverlay) {
            document.body.classList.remove('ad-popup-active'); // Remove class from body
            adOverlay.classList.remove('visible');
        }
    }

    // Show the popup 3 seconds after the page loads
    setTimeout(showAdPopup, 3000);

    // Add event listener to the close button
    if (closeBtn) {
        closeBtn.addEventListener('click', hideAdPopup);
    }

    // Optional: Close the popup if the user clicks on the overlay
    if (adOverlay) {
        adOverlay.addEventListener('click', function(event) {
            // Close only if the click is on the overlay itself, not on the container
            if (event.target === this) {
                hideAdPopup();
            }
        });
    }
