from django.urls import path
from django.contrib.auth import views as auth_views
from . import views

urlpatterns = [
    path("register/", views.register_view, name="register"),
    path("login/", views.login_view, name="login"),
    path("logout/", auth_views.LogoutView.as_view(), name="logout"),
    path("forgot-password/", views.forgot_password_view, name="forgot_password"),
    path("verify-otp/", views.verify_otp_view, name="verify_otp"),
    path("reset-password/", views.reset_password_view, name="reset_password"),
    path("dashboard/", views.dashboard, name="dashboard"),
    path("transactions/", views.transactions, name="transactions"),
    path("transactions/add/", views.add_transaction, name="add_transaction"),
    path("transactions/<int:pk>/edit/", views.edit_transaction, name="edit_transaction"),
    path("transactions/<int:pk>/delete/", views.delete_transaction, name="delete_transaction"),
    path("budget/", views.budget, name="budget"),
    path("projects/", views.projects, name="projects"),
    path("projects/<int:pk>/delete/", views.delete_project, name="delete_project"),
    path("settings/", views.settings_view, name="settings"),
    path("chatbot/", views.chatbot_api, name="chatbot_api"),
]
