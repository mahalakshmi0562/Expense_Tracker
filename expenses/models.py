from django.db import models
from django.contrib.auth.models import User
from django.utils import timezone

class Transaction(models.Model):
    EXPENSE = "expense"
    CREDIT = "credit"
    TYPE_CHOICES = [(EXPENSE, "Expense"), (CREDIT, "Credit")]
    PAYMENT_METHOD_CHOICES = [
        ("Cash", "Cash"),
        ("Bank Transfer", "Bank Transfer"),
        ("UPI", "UPI"),
        ("Other", "Other"),
    ]
    CATEGORIES = [
        ("Housing", "Housing"), ("Transportation", "Transportation"),
        ("Dine Out", "Dine Out"), ("Healthcare", "Healthcare"),
        ("Entertainment", "Entertainment"), ("Shopping", "Shopping"),
        ("Education", "Education"), ("Other", "Other"),
    ]
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="transactions")
    transaction_type = models.CharField(max_length=10, choices=TYPE_CHOICES, default=EXPENSE)
    title = models.CharField(max_length=120)
    category = models.CharField(max_length=30, choices=CATEGORIES, default="Other")
    amount = models.DecimalField(max_digits=12, decimal_places=2, help_text="Enter amount in INR")
    payment_method = models.CharField(
        max_length=20,
        choices=PAYMENT_METHOD_CHOICES,
        default="Other"
    )
    date = models.DateField(default=timezone.localdate)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-date", "-created_at"]

    def __str__(self):
        return f"{self.title} - ₹{self.amount}"

class MonthlyBudget(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="monthly_budgets")
    month = models.DateField(help_text="Use the first day of the month")
    amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("user", "month")
        ordering = ["-month"]

    def __str__(self):
        return f"{self.user.username} - {self.month:%B %Y}"

class Project(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name="projects")
    name = models.CharField(max_length=100)
    target_amount = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.name

