/**
 * Password Strength Component (JamPad Dark-Studio)
 */
window.PasswordStrength = function(passwordFieldId, strengthIndicatorId) {
    this.passwordField = document.getElementById(passwordFieldId);
    this.strengthIndicator = document.getElementById(strengthIndicatorId);
    this.strengthBar = document.getElementById('strength-bar');
    this.strengthText = document.getElementById('strength-text');

    var self = this;
    if (this.passwordField) {
        this.passwordField.addEventListener('input', function() {
            self.checkStrength();
        });
    }
};

window.PasswordStrength.prototype.checkStrength = function() {
    const password = this.passwordField.value;

    if (password.length === 0) {
        this.strengthIndicator.classList.add('hidden');
        return;
    }

    this.strengthIndicator.classList.remove('hidden');

    let score = 0;
    const requirements = {
        'req-length': password.length >= 8,
        'req-lower': /[a-z]/.test(password),
        'req-upper': /[A-Z]/.test(password),
        'req-number': /[0-9]/.test(password),
        'req-special': /[!@#$%^&*(),.?":{}|<>]/.test(password)
    };

    Object.entries(requirements).forEach(([id, met]) => {
        const element = document.getElementById(id);
        if (element) {
            element.style.color = met ? '#6EE7B7' : '#7A7F8C';
            if (met) score++;
        }
    });

    this.updateStrengthDisplay(score);
};

window.PasswordStrength.prototype.updateStrengthDisplay = function(score) {
    let strength, color, width;

    if (score <= 1) {
        strength = 'Very Weak';
        color = '#F87171';
        width = '20%';
    } else if (score === 2) {
        strength = 'Weak';
        color = '#FB923C';
        width = '40%';
    } else if (score === 3) {
        strength = 'Fair';
        color = '#F5A524';
        width = '60%';
    } else if (score === 4) {
        strength = 'Good';
        color = '#34D399';
        width = '80%';
    } else {
        strength = 'Strong';
        color = '#34D399';
        width = '100%';
    }

    if (this.strengthBar) {
        this.strengthBar.style.backgroundColor = color;
        this.strengthBar.style.width = width;
    }

    if (this.strengthText) {
        this.strengthText.textContent = strength;
        this.strengthText.style.color = color;
    }
};
