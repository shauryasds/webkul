from django.urls import path
from .views import ProfileView, PublicShareUserView, SignupView, LoginView

urlpatterns = [
    path('signup/', SignupView.as_view(), name='signup'),
    path('login/', LoginView.as_view(), name='login'),
    path('share/<uuid:token>/', PublicShareUserView.as_view(), name='shareuser'),
    
    path('profile/', ProfileView.as_view(), name='profile'),
]