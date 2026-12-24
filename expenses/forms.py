
from django import forms
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth.models import User
from .models import Transaction, MonthlyBudget, Project


class RegisterForm(UserCreationForm):
    email = forms.EmailField(
        required=True,
        label="Email Address"
    )

    first_name = forms.CharField(
        max_length=150,
        required=True,
        label="First Name"
    )

    class Meta:
        model = User
        fields = (
            "first_name",
            "username",
            "email",
            "password1",
            "password2"
        )

        labels = {
            "username": "Username",
        }

    def clean_email(self):
        email = self.cleaned_data["email"].lower()

        if User.objects.filter(email__iexact=email).exists():
            raise forms.ValidationError(
                "An account with this email already exists."
            )

        return email


class TransactionForm(forms.ModelForm):

    class Meta:
        model = Transaction

        fields = [
            "transaction_type",
            "title",
            "category",
            "amount",
            "date",
            "description"
        ]

        labels = {
            "transaction_type": "Transaction Type",
            "title": "Title",
            "category": "Category",
            "amount": "Amount",
            "date": "Date",
            "description": "Description",
        }

        widgets = {
            "date": forms.DateInput(
                attrs={"type": "date"}
            ),

            "description": forms.Textarea(
                attrs={"rows": 3}
            ),
        }

class CreditForm(forms.ModelForm):
    class Meta:
        model = Transaction
        fields = ["amount", "date", "payment_method", "description"]

        labels = {
            "amount": "Credit Amount (₹)",
            "date": "Date",
            "payment_method": "Payment Method",
            "description": "Description",
        }

        widgets = {
            "amount": forms.NumberInput(attrs={
                "placeholder": "Enter credit amount",
                "min": "1",
                "step": "0.01",
            }),
            "date": forms.DateInput(attrs={
                "type": "date",
            }),
            "payment_method": forms.Select(),
            "description": forms.Textarea(attrs={
                "rows": 3,
                "placeholder": "Enter description",
            }),
        }
        
class BudgetForm(forms.ModelForm):

    class Meta:
        model = MonthlyBudget

        fields = [
            "month",
            "amount"
        ]

        labels = {
            "month": "Month",
            "amount": "Budget Amount",
        }

        widgets = {
            "month": forms.DateInput(
                attrs={"type": "date"}
            )
        }


class ProjectForm(forms.ModelForm):

    class Meta:
        model = Project

        fields = [
            "name",
            "target_amount"
        ]

        labels = {
            "name": "Project Name",
            "target_amount": "Target Amount",
        }
