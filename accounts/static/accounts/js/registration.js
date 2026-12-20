/**
 * Registration Form Handler (JamPad Dark-Studio)
 * Supports the 2-card tactile role toggle synced with #role input
 */
document.addEventListener('DOMContentLoaded', function() {
    const roleInput = document.getElementById('role');
    const roleButtons = document.querySelectorAll('[data-role-option]');
    const instrumentsField = document.getElementById('instruments-field');
    const genresField = document.getElementById('genres-field');
    const genresHelperText = document.getElementById('genres-helper-text');
    const usernameField = document.getElementById('username');
    const emailField = document.getElementById('email');
    const password1Field = document.getElementById('password1');
    const password2Field = document.getElementById('password2');

    function syncRoleUI(role) {
        if (roleInput) roleInput.value = role;

        roleButtons.forEach(function(btn) {
            const isSelected = btn.dataset.roleOption === role;
            btn.classList.toggle('is-selected', isSelected);
            btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });

        if (!instrumentsField || !genresField) return;

        if (role === 'musician') {
            instrumentsField.classList.remove('hidden');
            genresField.classList.remove('hidden');
            if (genresHelperText) {
                genresHelperText.textContent = 'Select the genres you play';
            }
        } else if (role === 'band') {
            instrumentsField.classList.add('hidden');
            genresField.classList.remove('hidden');
            if (genresHelperText) {
                genresHelperText.textContent = "Select your band's musical genres";
            }
            instrumentsField.querySelectorAll('input[type="checkbox"]').forEach(function(cb) {
                cb.checked = false;
                cb.closest('label')?.classList.remove('is-selected');
            });
        } else {
            instrumentsField.classList.add('hidden');
            genresField.classList.add('hidden');
        }
    }

    roleButtons.forEach(function(btn) {
        btn.addEventListener('click', function() {
            syncRoleUI(btn.dataset.roleOption);
        });
    });

    // Initialize role state from server-rendered value (or default empty)
    if (roleInput && roleInput.value) {
        syncRoleUI(roleInput.value);
    }

    // Sync pill checkbox visual states
    document.querySelectorAll('.studio-pill-option input[type="checkbox"]').forEach(function(cb) {
        const label = cb.closest('label');
        if (cb.checked) label.classList.add('is-selected');
        cb.addEventListener('change', function() {
            label.classList.toggle('is-selected', cb.checked);
        });
    });

    if (password1Field && window.PasswordStrength) {
        new PasswordStrength('password1', 'password-strength');
    }

    if (window.FormValidator) {
        if (usernameField) {
            usernameField.addEventListener('input', function() {
                FormValidator.updateFieldValidation(this, FormValidator.validateUsername(this.value));
            });
        }
        if (emailField) {
            emailField.addEventListener('input', function() {
                FormValidator.updateFieldValidation(this, FormValidator.validateEmail(this.value));
            });
        }
        if (password1Field) {
            password1Field.addEventListener('input', function() {
                FormValidator.updateFieldValidation(this, FormValidator.validatePassword(this.value));
                if (password2Field && password2Field.value) {
                    FormValidator.updateFieldValidation(password2Field, this.value === password2Field.value);
                }
            });
        }
        if (password2Field) {
            password2Field.addEventListener('input', function() {
                FormValidator.updateFieldValidation(this, this.value === password1Field.value);
            });
        }
        if (window.hasFieldErrors) {
            FormValidator.scrollToFirstError();
        }
    }
});
