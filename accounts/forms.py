"""
Forms for user authentication and password reset.
"""

from django import forms
from django.contrib.auth import get_user_model
from django.contrib.auth.forms import SetPasswordForm as DjangoSetPasswordForm
from django.core.validators import validate_email
from django.core.exceptions import ValidationError

User = get_user_model()


class PasswordResetRequestForm(forms.Form):
    """
    Form for requesting a password reset.
    User enters their email address.
    """
    email = forms.EmailField(
        label='Email Address',
        max_length=254,
        widget=forms.EmailInput(attrs={
            'class': 'studio-input',
            'placeholder': 'you@example.com',
            'autocomplete': 'email',
        })
    )

    def clean_email(self):
        """Validate email format"""
        email = self.cleaned_data.get('email')
        try:
            validate_email(email)
        except ValidationError:
            raise forms.ValidationError("Please enter a valid email address.")
        return email.lower().strip()


class SetPasswordForm(DjangoSetPasswordForm):
    """
    Form for setting a new password.
    Extends Django's SetPasswordForm with JamPad studio styling.
    """
    new_password1 = forms.CharField(
        label='New Password',
        widget=forms.PasswordInput(attrs={
            'class': 'studio-input',
            'placeholder': 'Enter new password',
            'autocomplete': 'new-password',
        }),
        strip=False,
    )

    new_password2 = forms.CharField(
        label='Confirm New Password',
        widget=forms.PasswordInput(attrs={
            'class': 'studio-input',
            'placeholder': 'Confirm new password',
            'autocomplete': 'new-password',
        }),
        strip=False,
    )
