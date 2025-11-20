from django.urls import path
from .views import PostListCreateView, PostDetailView, LikeView, DislikeView

urlpatterns = [
    path('', PostListCreateView.as_view()),     
    path('<int:pk>/', PostDetailView.as_view()),
    path('<int:pk>/like/', LikeView.as_view()), 
    path('<int:pk>/dislike/', DislikeView.as_view()), 
]
