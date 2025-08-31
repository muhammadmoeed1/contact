document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const charCounter = document.getElementById('char-counter');
    const successModal = document.getElementById('successModal');
    const closeModal = document.getElementById('closeModal');

    // Character counter with color feedback
    messageInput.addEventListener('input', function() {
        const count = this.value.length;
        charCounter.textContent = count;
        charCounter.style.color = count < 20 ? 'var(--error)' : 'var(--success)';
    });

    // Enhanced form validation
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        let isValid = true;

        // Validate name
        if (!nameInput.value.trim()) {
            showError('name-error', 'Name is required');
            isValid = false;
        } else {
            hideError('name-error');
        }

        // Validate email
        if (!emailInput.value.trim()) {
            showError('email-error', 'Email is required');
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
            showError('email-error', 'Please enter a valid email');
            isValid = false;
        } else {
            hideError('email-error');
        }

        // Validate message
        if (!messageInput.value.trim()) {
            showError('message-error', 'Message is required');
            isValid = false;
        } else if (messageInput.value.trim().length < 20) {
            showError('message-error', 'Minimum 20 characters required');
            isValid = false;
        } else {
            hideError('message-error');
        }

        if (isValid) {
            // Simulate form submission
            setTimeout(() => {
                form.reset();
                charCounter.textContent = '0';
                charCounter.style.color = '#6c757d';
                successModal.classList.add('active');
            }, 500);
        }
    });

    // Close modal handler
    closeModal.addEventListener('click', function() {
        successModal.classList.remove('active');
    });

    // Reset form handler
    form.addEventListener('reset', function() {
        document.querySelectorAll('.error-message').forEach(el => {
            el.classList.remove('show');
        });
    });

    // Helper functions
    function showError(id, message) {
        const errorElement = document.getElementById(id);
        errorElement.textContent = message;
        errorElement.classList.add('show');
    }

    function hideError(id) {
        document.getElementById(id).classList.remove('show');
    }
});