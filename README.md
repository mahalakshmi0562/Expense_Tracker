# Expense Aware — Django Expense Tracker

A responsive Django + MySQL expense tracker inspired by the supplied dashboard screenshot.

## Included
- User registration and login (Django password hashing; unregistered users cannot log in)
- Forgot password with 6-digit email OTP, 5-minute expiry and maximum 5 attempts
- Dashboard summary cards, monthly trend chart, category doughnut chart, largest expenses
- Add/edit/delete expenses and credits
- Monthly budget management
- Projects
- English, Tamil and Hindi interface labels
- Display currency: INR, USD, AED, EUR, GBP, SGD, CAD, AUD
- Responsive layout, HTML, CSS and JavaScript

## 1. Requirements
- Python 3.10+
- MySQL Server and MySQL Workbench

This project uses PyMySQL so Windows users usually do not need to compile the native `mysqlclient` package.
- VS Code (recommended)

## 2. Create the database
Open MySQL Workbench and run:

```sql
CREATE DATABASE expense_tracker_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

## 3. Open the project in VS Code
Extract the ZIP. Open the `expense_tracker_django` folder (the folder containing `manage.py`).

In the VS Code terminal (PowerShell):

```powershell
py -m venv venv
.\venv\Scripts\Activate.ps1
py -m pip install -r requirements.txt
```

If PowerShell blocks activation, run this once in that terminal:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\venv\Scripts\Activate.ps1
```

## 4. Configure MySQL and email
Copy `.env.example` to a new file named `.env`.

Update `DB_USER`, `DB_PASSWORD`, and other MySQL values. For real OTP emails, configure Gmail SMTP:
1. Enable 2-Step Verification on the Gmail account.
2. Create a Google App Password.
3. Put that 16-character App Password in `EMAIL_HOST_PASSWORD`.
4. Set `EMAIL_HOST_USER` and `DEFAULT_FROM_EMAIL`.

Do not use your normal Gmail password. Keep `.env` private and do not upload it to GitHub.

For local testing without SMTP, set:
`EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend`
The OTP will appear in the terminal instead of being emailed.

## 5. Run migrations and start
```powershell
python manage.py check
python manage.py makemigrations expenses
python manage.py migrate
python manage.py runserver
```
Open http://127.0.0.1:8000/

Register a new account first, then log in. There is no shared demo login.

## 6. Currency and credit calculation
All transaction amounts are stored in INR to preserve the original value. Currency selection changes display only. The example conversion rates are approximate and are in `static/js/app.js`; update them when needed.

Remaining balance = Monthly starting budget + current-month credits − current-month expenses.

## Notes
- A monthly budget is the starting budget amount for that month.
- OTP email delivery requires working SMTP settings and internet access.
- This is a starter project. Before public deployment, set `DEBUG=False`, use a strong `SECRET_KEY`, configure HTTPS/security settings, and use a production web server.
