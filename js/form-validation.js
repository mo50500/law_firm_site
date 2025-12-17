document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');
    
    // Phone number validation pattern (Russian format: +7 (XXX) XXX-XX-XX)
    const phonePattern = /^\+7\s\(\d{3}\)\s\d{3}-\d{2}-\d{2}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const namePattern = /^[А-Яа-яЁё\s-]+$/;
    
    // Initialize phone input mask
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        // Set initial placeholder
        input.placeholder = '+7 (___) ___-__-__';
        
        input.addEventListener('input', function(e) {
            // Remove all non-digit characters
            let value = this.value.replace(/\D/g, '');
            
            // Format as +7 (XXX) XXX-XX-XX
            if (value.length > 0) {
                // If starts with 8 or 7, replace with +7
                if (value[0] === '8' || value[0] === '7') {
                    value = '7' + value.substring(1);
                } else if (value[0] === '9') {
                    // If starts with 9, assume it's a Russian number and add +7
                    value = '7' + value;
                }
                
                // Format the number
                let formattedValue = '+7 ';
                
                // Add area code in parentheses
                if (value.length > 1) {
                    formattedValue += `(${value.substring(1, 4)}`;
                }
                
                // Add the rest of the number with dashes
                if (value.length > 4) {
                    formattedValue += `) ${value.substring(4, 7)}`;
                }
                
                if (value.length > 7) {
                    formattedValue += `-${value.substring(7, 9)}`;
                }
                
                if (value.length > 9) {
                    formattedValue += `-${value.substring(9, 11)}`;
                }
                
                // Update the input value
                this.value = formattedValue;
            }
            
            // Validate on the fly
            if (this.value) {
                const phoneDigits = this.value.replace(/\D/g, '');
                // Check if it's a valid Russian number (11 digits with 7 or 8, or 10 digits starting with 9)
                const isValid = (phoneDigits.length === 11 && (phoneDigits[0] === '7' || phoneDigits[0] === '8')) || 
                               (phoneDigits.length === 10 && phoneDigits[0] === '9');
                
                if (!isValid) {
                    showError(this, 'Введите корректный номер телефона');
                } else {
                    clearError(this);
                }
            } else {
                clearError(this);
            }
        });
        
        // Handle backspace to allow deleting characters
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Backspace' && this.value.replace(/\D/g, '').length <= 1) {
                this.value = '';
                clearError(this);
            }
        });
        
        // Add paste handler to handle pasted numbers
        input.addEventListener('paste', function(e) {
            e.preventDefault();
            const pastedText = (e.clipboardData || window.clipboardData).getData('text');
            const numbers = pastedText.replace(/\D/g, '');
            
            // If pasting starts with 7 or 8, replace with +7
            if (numbers.match(/^[78]/)) {
                this.value = '+7' + numbers.substring(1);
            } else if (numbers.match(/^9/)) {
                this.value = '+7' + numbers;
            } else {
                this.value = numbers;
            }
            
            // Trigger input event to format the number
            const event = new Event('input');
            this.dispatchEvent(event);
        });
    });
    
    // Name validation
    const nameInputs = document.querySelectorAll('input[type="text"][name="name"]');
    nameInputs.forEach(input => {
        input.addEventListener('input', function() {
            if (this.value && !namePattern.test(this.value)) {
                showError(this, 'Используйте только русские буквы, пробелы и дефисы');
            } else {
                clearError(this);
            }
        });
    });
    
    // Form validation
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let isValid = true;
            const formData = new FormData(this);
            const formElements = this.elements;
            
            // Reset previous errors
            resetFormErrors(this);
            
            // Validate each field
            for (let element of formElements) {
                if (element.hasAttribute('required') && !element.value.trim()) {
                    showError(element, 'Это поле обязательно для заполнения');
                    isValid = false;
                } else if (element.type === 'email' && element.value && !emailPattern.test(element.value)) {
                    showError(element, 'Введите корректный email');
                    isValid = false;
                } else if (element.type === 'tel' && element.value) {
                    const phoneDigits = element.value.replace(/\D/g, '');
                    // Check if it's a valid Russian number (11 digits with 7 or 8, or 10 digits starting with 9)
                    const isValidPhone = (phoneDigits.length === 11 && (phoneDigits[0] === '7' || phoneDigits[0] === '8')) || 
                                       (phoneDigits.length === 10 && phoneDigits[0] === '9');
                    
                    if (!isValidPhone) {
                        showError(element, 'Введите корректный номер телефона');
                        isValid = false;
                    }
                } else if (element.type === 'text' && element.name === 'name' && element.value && !namePattern.test(element.value)) {
                    showError(element, 'Используйте только русские буквы, пробелы и дефисы');
                    isValid = false;
                }
            }
            
            if (isValid) {
                // Here you would typically send the form data to a server
                console.log('Form is valid, submitting...', Object.fromEntries(formData));
                
                // Hide the form and show success message
                const formContainer = document.getElementById('consultation-form-container');
                const successMessage = document.getElementById('form-success');
                
                if (formContainer && successMessage) {
                    // Hide form
                    formContainer.style.display = 'none';
                    
                    // Show success message
                    successMessage.style.display = 'block';
                    
                    // Reset form
                    this.reset();
                    
                    // Close modal after 3 seconds
                    setTimeout(() => {
                        const modal = this.closest('.modal');
                        if (modal) {
                            modal.classList.remove('active');
                            document.body.classList.remove('modal-open');
                            
                            // Reset form and show it again after modal is closed
                            setTimeout(() => {
                                formContainer.style.display = 'block';
                                successMessage.style.display = 'none';
                            }, 300);
                        } else {
                            // If not in modal, just reset after 5 seconds
                            setTimeout(() => {
                                formContainer.style.display = 'block';
                                successMessage.style.display = 'none';
                            }, 5000);
                        }
                    }, 3000);
                } else {
                    // Fallback if elements not found
                    this.reset();
                }
            }
        });
    });
    
    // Show error message for a field
    function showError(input, message) {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;
        
        let errorElement = formGroup.querySelector('.error-message');
        
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            formGroup.appendChild(errorElement);
        }
        
        errorElement.textContent = message;
        formGroup.classList.add('has-error');
        
        // Focus the problematic field
        input.focus();
    }
    
    // Clear error for a field
    function clearError(input) {
        const formGroup = input.closest('.form-group');
        if (!formGroup) return;
        
        formGroup.classList.remove('has-error');
        const errorElement = formGroup.querySelector('.error-message');
        if (errorElement) {
            errorElement.textContent = '';
        }
    }
    
    // Reset all form errors
    function resetFormErrors(form) {
        const errorMessages = form.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
        
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => group.classList.remove('has-error'));
    }
    
    // Real-time validation for inputs
    document.querySelectorAll('input, textarea, select').forEach(input => {
        input.addEventListener('input', function() {
            const formGroup = this.closest('.form-group');
            if (!formGroup) return;
            
            const errorElement = formGroup.querySelector('.error-message');
            if (errorElement) {
                errorElement.remove();
                formGroup.classList.remove('has-error');
            }
        });
    });
});
