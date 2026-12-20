/**
 * Form Validation Utilities (JamPad Dark-Studio)
 */
window.FormValidator = {
    updateFieldValidation: function(field, isValid) {
        if (!field) return;

        if (field.value.trim() === '') {
            field.classList.remove('studio-input-error', 'studio-input-valid');
            return;
        }

        if (isValid) {
            field.classList.remove('studio-input-error');
            field.classList.add('studio-input-valid');
        } else {
            field.classList.remove('studio-input-valid');
            field.classList.add('studio-input-error');
        }
    },

    validateUsername: function(username) {
        const trimmed = username.trim();
        return trimmed.length >= 3 && /^[a-zA-Z0-9_]+$/.test(trimmed);
    },

    validateEmail: function(email) {
        const trimmed = email.trim();
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    },

    validatePassword: function(password) {
        return password.length >= 8 &&
               /[a-z]/.test(password) &&
               /[A-Z]/.test(password) &&
               /[0-9]/.test(password) &&
               /[!@#$%^&*(),.?":{}|<>]/.test(password);
    },

    scrollToFirstError: function() {
        const firstErrorField = document.querySelector('.studio-input-error');
        if (firstErrorField) {
            firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstErrorField.focus();
        }
    }
};
