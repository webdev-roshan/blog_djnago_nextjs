from django.urls import path
from .views import (
    BlogsListCreateView,
    BlogsRetrieveUpdateDestroyView,
    CommentsListCreateView,
    CommentsRetrieveUpdateDestroyView
)

urlpatterns = [
    path('blogs/', BlogsListCreateView.as_view(), name='blogs-list-create'),
    path('blogs/<int:pk>/', BlogsRetrieveUpdateDestroyView.as_view(),
         name='blogs-detail'),
    path('blogs/<int:blog_id>/comments/',
         CommentsListCreateView.as_view(), name='comments-list-create'),
    path('comments/<int:pk>/', CommentsRetrieveUpdateDestroyView.as_view(),
         name='comments-detail'),
]
