from django.urls import path
from .views import ProfileView, SignupView, LoginView

urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),
    
    path('profile/', ProfileView.as_view(), name='profile'),
]