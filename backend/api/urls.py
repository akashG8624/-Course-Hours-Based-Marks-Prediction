from .views import PredictAPIView,StudentDataView,StudentDataOperations,RegisterView,LogoutView,LoginView,ProfileView
from django.urls import path

urlpatterns = [
    path('Regist/',RegisterView.as_view()),
    path('login/',LoginView.as_view()),
    path('logout/',LogoutView.as_view()),
    path('profile/',ProfileView.as_view()),
    path("add/",StudentDataView.as_view(),name="add_data"),
    path("operation/<int:pk>/",StudentDataOperations.as_view(),name="update and delete data"),
    path("predict/",PredictAPIView.as_view(),name="prediction data")
]
