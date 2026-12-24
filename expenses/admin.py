from django.contrib import admin
from .models import Transaction, MonthlyBudget, Project

admin.site.register(Transaction)
admin.site.register(MonthlyBudget)
admin.site.register(Project)