from django.urls import path
from .views import (
    LoginView,
    ProtectedHelloView,
    RegisterView,
    StudentProfileView,
    ResumeListView,
    ResumeDetailView,
    NoteListView,
    NoteDetailView,
    JobApplicationListView,
    JobApplicationDetailView,
)

urlpatterns = [
    path('register/', RegisterView.as_view(), name='register'),
    path('login/', LoginView.as_view(), name='login'),
    path('profile/', StudentProfileView.as_view(), name='student-profile'),
    path('protected/hello/', ProtectedHelloView.as_view(), name='protected-hello'),

    path('resumes/', ResumeListView.as_view(), name='resume-list'),
    path('resumes/<int:pk>/', ResumeDetailView.as_view(), name='resume-detail'),

    path('notes/', NoteListView.as_view(), name='note-list'),
    path('notes/<int:pk>/', NoteDetailView.as_view(), name='note-detail'),

    path('jobs/', JobApplicationListView.as_view(), name='job-list'),
    path('jobs/<int:pk>/', JobApplicationDetailView.as_view(), name='job-detail'),
]
