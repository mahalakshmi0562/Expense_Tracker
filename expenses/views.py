from decimal import Decimal
from django.contrib import messages
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from django.db.models import Sum
from django.shortcuts import render, redirect, get_object_or_404
from django.utils import timezone
from django.views.decorators.http import require_POST
from .forms import RegisterForm, TransactionForm, CreditForm, BudgetForm, ProjectForm
from .models import Transaction, MonthlyBudget, Project
import json
from google import genai
from google.genai import types
from django.conf import settings
from django.http import JsonResponse
from django.views.decorators.http import require_POST
import secrets

from django.core.mail import send_mail
from django.contrib.auth.hashers import make_password, check_password
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.utils.html import escape

def home(request):
    return redirect("dashboard" if request.user.is_authenticated else "login")

def register_view(request):
    if request.user.is_authenticated:
        return redirect("dashboard")
    form = RegisterForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        user = form.save()
        messages.success(request, "Your account was created. Please log in.")
        return redirect("login")
    return render(request, "registration/register.html", {"form": form})

def login_view(request):
    if request.user.is_authenticated:
        return redirect("dashboard")
    error = None
    if request.method == "POST":
        username_or_email = request.POST.get("username", "").strip()
        password = request.POST.get("password", "")
        user_obj = User.objects.filter(email__iexact=username_or_email).first()
        username = user_obj.username if user_obj else username_or_email
        user = authenticate(request, username=username, password=password)
        if user is not None:
            login(request, user)
            return redirect("dashboard")
        error = "Invalid username/email or password. Please register first if you don't have an account."
    return render(request, "registration/login.html", {"error": error})


# FORGOT PASSWORD - OTP RECOVERY

def forgot_password_view(request):

    if request.user.is_authenticated:
        return redirect("dashboard")

    if request.method == "POST":

        email = request.POST.get("email", "").strip().lower()

        if not email:
            messages.error(request, "Please enter your registered email.")
            return render(request, "registration/forgot_password.html")

        # Find the existing registered user
        user = User.objects.filter(
            email__iexact=email
        ).exclude(email="").first()

        # Store email in session
        request.session["reset_email"] = email
        request.session["reset_verified"] = False

        if user:

            # Prevent repeated OTP requests within 60 seconds
            last_sent = request.session.get("otp_last_sent", 0)
            now = timezone.now().timestamp()

            if now - last_sent < 60 and request.session.get("otp_hash"):
                messages.info(
                    request,
                    "Please wait 60 seconds before requesting another OTP."
                )
                return redirect("verify_otp")

            # Generate a random 6-digit OTP
            otp = str(secrets.randbelow(900000) + 100000)

            # Store hashed OTP in session
            request.session["otp_hash"] = make_password(otp)
            request.session["otp_expiry"] = now + 300
            request.session["otp_attempts"] = 0
            request.session["otp_last_sent"] = now

            try:
                username = escape(user.username)
                otp_message = (
                    f"Hello {user.username},\n\n"
                    f"Your password reset OTP is: {otp}\n\n"
                    "This OTP is valid for 5 minutes.\n"
                    "Do not share this OTP with anyone.\n\n"
                    "If you did not request a password reset, "
                    "please ignore this email.\n\n"
                    "Best regards,\n"
                    "Expense Tracker Support Team"
                )

                html_message = f"""
                <!DOCTYPE html>
                <html>
                <head>
                    <meta charset="UTF-8">
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                </head>
                <body style="margin:0; padding:20px; background:#f1f5f9;
                            font-family:Arial,sans-serif;">

                <table width="100%" cellpadding="0" cellspacing="0"
                    style="max-width:600px; margin:auto; background:#ffffff;
                            border-radius:12px; overflow:hidden;">

                    <tr>
                        <td style="background:#172554; padding:30px;
                                text-align:center; color:white;">
                            <h1 style="margin:0; font-size:25px;">
                                ◉ EXPENSE AWARE
                            </h1>
                            <p style="margin:8px 0 0; color:#cbd5e1;
                                    font-size:12px;">
                                SMARTER SPENDING STARTS HERE
                            </p>
                        </td>
                    </tr>

                    <tr>
                        <td style="padding:35px 30px; color:#334155;">

                            <h2 style="color:#172554; margin-top:0;">
                                Password Reset Request
                            </h2>

                            <p>Hello {username},</p>

                            <p>
                                We received a request to reset the password
                                for your Expense Tracker account.
                            </p>

                            <div style="background:#eff6ff; padding:25px;
                                        text-align:center; border-radius:10px;
                                        margin:25px 0;">

                                <p style="color:#475569; font-size:13px;
                                        font-weight:bold; margin:0 0 12px;">
                                    YOUR ONE-TIME PASSWORD
                                </p>

                                <h1 style="color:#1d4ed8; font-size:34px;
                                        letter-spacing:8px; margin:0;">
                                    {otp}
                                </h1>

                                <p style="color:#64748b; font-size:13px;
                                        margin:12px 0 0;">
                                    Valid for 5 minutes
                                </p>
                            </div>

                            <p style="font-size:14px; line-height:1.7;">
                                For your security, never share this OTP
                                with anyone.
                            </p>

                            <p style="font-size:14px; line-height:1.7;">
                                If you did not request a password reset,
                                please ignore this email. Your account
                                remains secure.
                            </p>

                            <p style="margin-top:30px; line-height:1.6;">
                                Best regards,<br>
                                <strong style="color:#172554;">
                                    Expense Tracker Support Team
                                </strong>
                            </p>

                        </td>
                    </tr>

                    <tr>
                        <td style="background:#f1f5f9; padding:18px;
                                text-align:center; color:#64748b;
                                font-size:12px;">
                            © 2026 Expense Aware. All rights reserved.
                        </td>
                    </tr>

                </table>
                </body>
                </html>
                """

                send_mail(
                    subject="Password Reset OTP | Expense Aware",
                    message=otp_message,
                    from_email=None,
                    recipient_list=[user.email],
                    html_message=html_message,
                    fail_silently=False,
                )

            except Exception as error:
                print("OTP EMAIL ERROR:", repr(error))
                request.session.pop("otp_hash", None)
                request.session.pop("otp_expiry", None)
                messages.error(
                    request,
                    "Unable to send OTP. Please check your email configuration."
                )
                return render(
                    request,
                    "registration/forgot_password.html"
                )

        # Same message for registered and unregistered email addresses
        messages.success(
            request,
            "If this email is registered, a password reset OTP has been sent."
        )

        return redirect("verify_otp")

    return render(request, "registration/forgot_password.html")


# VERIFY OTP

def verify_otp_view(request):
    if request.user.is_authenticated:
        return redirect("dashboard")

    if not request.session.get("reset_email"):
        messages.error(request, "Please request a password reset OTP first.")
        return redirect("forgot_password")

    expiry = request.session.get("otp_expiry", 0)
    now = timezone.now().timestamp()

    remaining_seconds = max(0, int(expiry - now))

    if request.method == "POST":
        entered_otp = request.POST.get("otp", "").strip()
        otp_hash = request.session.get("otp_hash")
        attempts = request.session.get("otp_attempts", 0)

        if not otp_hash or remaining_seconds <= 0:
            request.session.pop("otp_hash", None)
            messages.error(request, "OTP expired. Please request a new OTP.")
            return redirect("forgot_password")

        if attempts >= 5:
            request.session.pop("otp_hash", None)
            messages.error(request, "Too many incorrect attempts. Request a new OTP.")
            return redirect("forgot_password")

        if not check_password(entered_otp, otp_hash):
            request.session["otp_attempts"] = attempts + 1
            messages.error(request, "Incorrect OTP. Please try again.")

            return render(request, "registration/verify_otp.html", {
                "remaining_seconds": remaining_seconds
            })

        request.session["reset_verified"] = True
        request.session["reset_verified_expiry"] = now + 300

        request.session.pop("otp_hash", None)
        request.session.pop("otp_expiry", None)
        request.session.pop("otp_attempts", None)

        messages.success(request, "OTP verified successfully!")
        return redirect("reset_password")

    return render(request, "registration/verify_otp.html", {
        "remaining_seconds": remaining_seconds
    })

# RESET PASSWORD

def reset_password_view(request):

    if request.user.is_authenticated:
        return redirect("dashboard")

    if not request.session.get("reset_verified"):
        messages.error(request, "Please verify your OTP first.")
        return redirect("forgot_password")

    email = request.session.get("reset_email")

    user = User.objects.filter(email__iexact=email).first()

    if not user:
        messages.error(request, "Account not found. Please try again.")
        return redirect("forgot_password")

    if request.method == "POST":

        password = request.POST.get("password", "")
        confirm_password = request.POST.get("confirm_password", "")

        if not password or not confirm_password:
            messages.error(request, "Please fill in both password fields.")

        elif password != confirm_password:
            messages.error(request, "Passwords do not match.")

        else:
            try:
                validate_password(password, user)

                # Update existing account password
                user.set_password(password)
                user.save()

                # Clear reset information from session
                for key in [
                    "reset_email",
                    "reset_verified",
                    "otp_hash",
                    "otp_expiry",
                    "otp_attempts",
                    "otp_last_sent",
                ]:
                    request.session.pop(key, None)

                messages.success(
                    request,
                    "Password changed successfully! Please log in."
                )

                return redirect("login")

            except ValidationError as error:
                for item in error.messages:
                    messages.error(request, item)

    return render(request, "registration/reset_password.html")

def month_start(date_value):
    return date_value.replace(day=1)

@login_required
def dashboard(request):
    today = timezone.localdate()
    month = month_start(today)
    qs = Transaction.objects.filter(user=request.user, date__year=today.year, date__month=today.month)
    expenses_total = qs.filter(transaction_type="expense").aggregate(v=Sum("amount"))["v"] or Decimal("0")
    credits_total = qs.filter(transaction_type="credit").aggregate(v=Sum("amount"))["v"] or Decimal("0")
    budget_obj = MonthlyBudget.objects.filter(user=request.user, month=month).first()
    budget_amount = budget_obj.amount if budget_obj else Decimal("0")
    remaining = budget_amount + credits_total - expenses_total
    categories = []
    category_rows = []
    for key, label in Transaction.CATEGORIES:
        total = qs.filter(transaction_type="expense", category=key).aggregate(v=Sum("amount"))["v"] or Decimal("0")
        categories.append({"name": label, "amount": float(total)})
        category_rows.append((label, total))
    largest = qs.filter(transaction_type="expense").order_by("-amount")[:5]
    monthly = []
    for m in range(1, 13):
        total = Transaction.objects.filter(user=request.user, transaction_type="expense",
            date__year=today.year, date__month=m).aggregate(v=Sum("amount"))["v"] or Decimal("0")
        monthly.append(float(total))
    recent = Transaction.objects.filter(user=request.user)[:8]
    context = {
        "today": today, "month_label": today.strftime("%B %Y"), "expenses_total": expenses_total,
        "credits_total": credits_total, "budget_amount": budget_amount, "remaining": remaining,
        "categories_json": categories,
        "monthly_json": monthly,
        "largest": largest, "recent": recent, "category_rows": category_rows,
        "budget_obj": budget_obj,
    }
    return render(request, "expenses/dashboard.html", context)

@login_required
def transactions(request):
    items = Transaction.objects.filter(user=request.user)
    kind = request.GET.get("type", "")
    if kind in ("expense", "credit"):
        items = items.filter(transaction_type=kind)
    return render(request, "expenses/transactions.html", {"items": items, "kind": kind})

@login_required
def add_transaction(request):

    is_credit = request.GET.get("type") == "credit"

    if is_credit:
        form = CreditForm(request.POST or None)

        if request.method == "POST" and form.is_valid():
            obj = form.save(commit=False)
            obj.user = request.user
            obj.transaction_type = "credit"
            obj.title = f"Credit - {obj.payment_method}"
            obj.category = "Other"
            obj.save()

            messages.success(request, "Credit added successfully.")
            return redirect("dashboard")

        heading = "Add Credit"

    else:
        form = TransactionForm(request.POST or None)

        if request.method == "POST" and form.is_valid():
            obj = form.save(commit=False)
            obj.user = request.user
            obj.save()

            messages.success(request, "Expense added successfully.")
            return redirect("dashboard")

        heading = "Add Expense"

    return render(request, "expenses/transaction_form.html", {
        "form": form,
        "heading": heading,
        "is_credit": is_credit,
    })

@login_required
def edit_transaction(request, pk):
    obj = get_object_or_404(
        Transaction,
        pk=pk,
        user=request.user
    )

    is_credit = obj.transaction_type == "credit"

    if is_credit:
        form = CreditForm(request.POST or None, instance=obj)

        if request.method == "POST" and form.is_valid():
            credit = form.save(commit=False)
            credit.user = request.user
            credit.transaction_type = "credit"
            credit.title = f"Credit - {credit.payment_method}"
            credit.category = "Other"
            credit.save()

            messages.success(request, "Credit updated successfully.")
            return redirect("transactions")

        heading = "Edit Credit"

    else:
        form = TransactionForm(request.POST or None, instance=obj)

        if request.method == "POST" and form.is_valid():
            form.save()
            messages.success(request, "Expense updated successfully.")
            return redirect("transactions")

        heading = "Edit Expense"

    return render(request, "expenses/transaction_form.html", {
        "form": form,
        "heading": heading,
        "is_credit": is_credit,
    })

@login_required
@require_POST
def delete_transaction(request, pk):
    obj = get_object_or_404(Transaction, pk=pk, user=request.user)
    obj.delete()
    messages.success(request, "Transaction deleted.")
    return redirect("transactions")

@login_required
def budget(request):
    today = timezone.localdate()
    month = month_start(today)
    obj, _ = MonthlyBudget.objects.get_or_create(user=request.user, month=month)
    form = BudgetForm(request.POST or None, instance=obj)
    if request.method == "POST" and form.is_valid():
        saved = form.save(commit=False)
        saved.user = request.user
        saved.month = month
        saved.save()
        messages.success(request, "Monthly budget saved.")
        return redirect("budget")
    return render(request, "expenses/budget.html", {"form": form, "obj": obj})

@login_required
def projects(request):
    form = ProjectForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        obj = form.save(commit=False)
        obj.user = request.user
        obj.save()
        messages.success(request, "Project added.")
        return redirect("projects")
    return render(request, "expenses/projects.html", {"form": form, "items": Project.objects.filter(user=request.user)})

@login_required
@require_POST
def delete_project(request, pk):
    get_object_or_404(Project, pk=pk, user=request.user).delete()
    messages.success(request, "Project deleted.")
    return redirect("projects")

@login_required
def settings_view(request):
    if request.method == "POST":
        request.session["language"] = request.POST.get("language", "en")
        request.session["currency"] = request.POST.get("currency", "INR")
        messages.success(request, "Display preferences saved.")
        return redirect("settings")
    return render(request, "expenses/settings.html", {
        "language": request.session.get("language", "en"),
        "currency": request.session.get("currency", "INR"),
    })



# CHATBOT API

@require_POST
@login_required
def chatbot_api(request):
    try:
        data = json.loads(request.body)
        user_message = data.get("message", "").strip()
        message = user_message.lower()

        if not message:
            return JsonResponse({"reply": "Please enter your question."}, status=400)


        # INSTANT ANSWERS FOR COMMON QUESTIONS

        if any(x in message for x in ["hi", "hello", "hey", "good morning", "good evening"]):
            reply = "Hello! 👋 Welcome to Expense Tracker. Ask me anything about expenses, credits, savings, budgets, projects or your dashboard."

        elif "explain" in message and any(x in message for x in ["website", "project", "system"]):
            reply = (
                "This Expense Tracker is a personal finance management website. "
                "You can record your expenses and income, set monthly budgets, "
                "manage projects, monitor your spending and view financial reports."
            )

        elif "what is" in message and "expense" in message or message in ["expense", "expenses"]:
            reply = (
                "An expense is money you spend. Examples include food, shopping, "
                "travel, rent, electricity bills and education. You can record "
                "your expenses in the Expenses section."
            )

        elif "what is" in message and "credit" in message or message == "credit":
            reply = (
                "Credit means money received or income. Examples include salary, "
                "freelance income, business income and other money received. "
                "You can add it using Add Credit."
            )

        elif "saving" in message or "savings" in message:
            reply = (
                "Savings are the money you keep after spending. In this website, "
                "you can monitor your remaining balance using your budget, credits "
                "and expenses. Remaining balance = Budget + Credits - Expenses."
            )

        elif "project" in message and any(x in message for x in ["target", "amount", "set", "add", "create", "what is"]):
            reply = (
                "Projects help you plan financial goals, such as buying a laptop, "
                "saving for education or planning a trip. Open Projects, add a "
                "project name and enter its target amount, then save it."
            )

        elif "project" in message:
            reply = (
                "The Projects section helps you organize your financial goals. "
                "You can create projects and set a target amount for each project."
            )

        elif "budget" in message and any(x in message for x in ["set", "create", "add", "change", "update"]):
            reply = (
                "To set your monthly budget: 1. Open Budget from the sidebar. "
                "2. Enter your planned monthly budget amount. "
                "3. Save your budget. You can monitor your spending and remaining "
                "balance on the Dashboard."
            )

        elif "budget" in message:
            reply = (
                "A budget is the amount of money you plan to spend during a month. "
                "It helps you control spending and avoid unnecessary expenses. "
                "You can manage it in the Budget section."
            )

        elif any(x in message for x in ["add credit", "add income", "credit amount", "how to add credit", "how to add income"]):
            reply = (
                "To add credit or income: 1. Click Add Credit in the sidebar. "
                "2. Enter the amount. 3. Select the category and date. "
                "4. Add a description if needed. 5. Click Save."
            )

        elif "credit" in message and any(x in message for x in ["add", "enter", "record", "save"]):
            reply = (
                "To record a credit, open Add Credit, enter the amount, choose "
                "the category, select the date and save the transaction."
            )

        elif any(x in message for x in ["expense", "expenses", "spend", "spending"]) and any(x in message for x in ["how", "add", "set", "create", "enter", "record"]):
            reply = (
                "To add an expense:\n"
                "1. Open Expenses from the sidebar.\n"
                "2. Click Add Expense.\n"
                "3. Enter the amount.\n"
                "4. Select the expense category.\n"
                "5. Select the date.\n"
                "6. Enter a description, such as Bought groceries.\n"
                "7. Click Save."
            )

        elif any(x in message for x in ["edit expense", "update expense", "change expense", "edit transaction"]):
            reply = (
                "To edit an expense, open the Expenses page, find the transaction "
                "you want to change, click Edit, update the details and save."
            )

        elif any(x in message for x in ["delete expense", "remove expense", "delete transaction"]):
            reply = (
                "To delete an expense, open the Expenses page, find the transaction "
                "and click Delete. Check the transaction carefully before deleting."
            )

        elif any(x in message for x in ["month wise", "monthly expense", "monthly expenses", "month-wise", "expenses by month"]):
            reply = (
                "To view expenses month-wise, open the Dashboard and check the "
                "monthly expense trend chart. You can also use the month navigation "
                "to view a selected month's financial details."
            )

        elif any(x in message for x in ["category wise", "category-wise", "by category", "expense category", "categories"]):
            reply = (
                "To view category-wise expenses, open the Dashboard and check the "
                "category-wise doughnut chart and category table. They help you "
                "understand how much you spend on food, shopping, travel and other categories."
            )

        elif any(x in message for x in ["maximum spending", "max spending", "highest spending", "largest expense", "most spending", "maximum expense"]):
            reply = (
                "You can find your maximum spending on the Dashboard. Check the "
                "Largest Expense section to identify your biggest transaction. "
                "The category chart also helps identify where you spend more."
            )

        elif "description" in message and any(x in message for x in ["why", "use", "need", "purpose"]):
            reply = (
                "A description explains why you made a transaction. For example, "
                "'Bought groceries', 'Bus ticket' or 'Electricity bill'. "
                "It helps you remember the purpose of each expense or credit. "
                "It makes your transaction history easier to understand."
            )

        elif "description" in message:
            reply = (
                "A description is a short note about a transaction. You can enter "
                "details such as 'Bought groceries' or 'Paid electricity bill'."
            )

        elif any(x in message for x in ["dashboard", "home page", "main page"]):
            reply = (
                "The Dashboard is the main page of your Expense Tracker. It displays "
                "your total expenses, credits, budget, remaining balance, monthly "
                "trend chart, category-wise chart and largest expense."
            )

        elif any(x in message for x in ["chart", "graph", "report", "analysis"]):
            reply = (
                "Charts help you understand your financial activity. The monthly "
                "trend chart shows spending over time. The category chart shows "
                "how your expenses are divided between different categories."
            )

        elif any(x in message for x in ["remaining balance", "balance", "leftover money"]):
            reply = (
                "Your remaining balance is calculated as Budget + Credits - Expenses. "
                "It helps you understand how much money is left based on the amounts "
                "recorded in your account."
            )

        elif any(x in message for x in ["settings", "change language", "currency"]):
            reply = (
                "Open Settings from the sidebar to change your preferred language "
                "and currency. Available currency options depend on your website settings."
            )

        elif any(x in message for x in ["register", "registration", "create account", "sign up"]):
            reply = (
                "To create an account, open the Register page, enter the required "
                "details and submit the form. After registration, log in to use "
                "your Expense Tracker."
            )

        elif any(x in message for x in ["login", "log in", "password", "sign in"]):
            reply = (
                "To log in, enter your registered username and password on the "
                "Login page. After successful login, you can access your Dashboard."
            )

        elif any(x in message for x in ["all features", "features", "what can you do", "help me"]):
            reply = (
                "Your Expense Tracker includes Dashboard, Expenses, Add Credit, "
                "Monthly Budget, Projects, Settings and financial charts. "
                "You can record transactions, monitor spending, plan budgets "
                "and manage financial goals."
            )

        else:
            # USE GEMINI FOR OTHER QUESTIONS

            api_key = settings.GEMINI_API_KEY

            if not api_key:
                return JsonResponse({
                    "reply": "AI service is not configured. Please check your settings."
                }, status=500)

            from google.genai import types

            system_prompt = """
            You are a helpful assistant for a Django Expense Tracker website.

            Answer questions about:
            - Expenses and income
            - Monthly budgets
            - Dashboard and charts
            - Projects
            - Settings, language and currency
            - Registration and login
            - Managing transactions

            Use simple English and step-by-step instructions.
            Understand spelling mistakes.
            Do not claim to access or change actual financial records.
            Keep answers short and clear.
            """

            history = request.session.get("chatbot_history", [])
            history.append({
                "role": "user",
                "parts": [{"text": user_message}]
            })
            history = history[-4:]

            client = genai.Client(
                api_key=api_key,
                http_options=types.HttpOptions(
                    timeout=60000,
                    retry_options=types.HttpRetryOptions(attempts=1)
                )
            )

            try:
                response = client.models.generate_content(
                    model="gemini-3.8-flash",
                    contents=history,
                    config=types.GenerateContentConfig(
                        system_instruction=system_prompt,
                        temperature=0.5,
                        max_output_tokens=300
                    )
                )

                reply = response.text

                if not reply:
                    reply = "I could not generate an answer. Please try asking differently."

                else:
                    history.append({
                        "role": "model",
                        "parts": [{"text": reply}]
                    })
                    request.session["chatbot_history"] = history[-4:]

            finally:
                client.close()

        return JsonResponse({"reply": reply})

    except json.JSONDecodeError:
        return JsonResponse({"reply": "Invalid message format."}, status=400)

    except Exception as error:
        print("GEMINI CHATBOT ERROR:", repr(error))
        return JsonResponse({
            "reply": "Gemini is temporarily unavailable. Please try again later."
        }, status=503)
