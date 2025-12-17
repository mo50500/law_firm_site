document.addEventListener('DOMContentLoaded', () => {
    // Modal functionality
    const modalTriggers = document.querySelectorAll('.open-modal');
    const modals = document.querySelectorAll('.modal');
    const body = document.body;
    let activeModal = null;

    // Initialize all modals as hidden and set up close buttons
    modals.forEach(modal => {
        // Hide modal initially
        modal.style.display = 'none';
        
        // Add close button if not exists
        const closeButton = modal.querySelector('.modal__close');
        if (closeButton) {
            closeButton.addEventListener('click', () => closeModal(modal));
        }
    });

    // Open modal function
    function openModal(modal) {
        if (!modal) return;
        
        // Close any open modal first
        if (activeModal) {
            closeModal(activeModal);
        }
        
        // Show the modal
        modal.style.display = 'flex';
        setTimeout(() => {
            modal.classList.add('active');
            body.classList.add('modal-open');
            activeModal = modal;
        }, 10);
    }

    // Close modal function
    function closeModal(modal) {
        if (!modal) return;
        
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            body.classList.remove('modal-open');
            if (activeModal === modal) {
                activeModal = null;
            }
        }, 300); // Match this with your CSS transition time
    }

    // Open modal on trigger click
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const modalId = trigger.getAttribute('data-modal');
            // If modalId is 'consultation', use the correct ID from HTML
            const targetModalId = modalId === 'consultation' ? 'consultation-modal' : modalId;
            const modal = document.getElementById(targetModalId);
            
            if (modal) {
                openModal(modal);
            } else {
                console.error(`Modal with ID '${targetModalId}' not found`);
                console.log('Available modals:', Array.from(modals).map(m => m.id));
            }
        });
    });

    // Close on X button click
    document.addEventListener('click', (e) => {
        // Check if click was on a close button
        if (e.target.closest('.modal__close')) {
            e.preventDefault();
            const modal = e.target.closest('.modal');
            closeModal(modal);
        }
    });

    // Close on overlay click
    modals.forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal(modal);
            }
        });
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && activeModal) {
            closeModal(activeModal);
        }
    });

    // Prevent modal from closing when clicking inside modal content
    document.querySelectorAll('.modal__content').forEach(content => {
        content.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    });
});
