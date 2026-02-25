from django.shortcuts import render

from rest_framework import generics,status
from .models import StudentPrediction , StudentData
from .serializers import StudentDataSerializer , StudentPredictionSerializer
import joblib
from rest_framework.response import Response

class StudentDataView(generics.ListCreateAPIView):
    queryset = StudentData.objects.all()
    serializer_class = StudentDataSerializer
    
class StudentDataOperations(generics.RetrieveUpdateDestroyAPIView):
    queryset = StudentData.objects.all()
    serializer_class = StudentDataSerializer
    




from rest_framework.views import APIView
from rest_framework.response import Response
import numpy as np
import joblib
import os
from django.conf import settings

from .models import StudentPrediction


model = joblib.load("Marks_pridiction.pkl")


class PredictAPIView(APIView):

    def post(self, request):

        courses = int(request.data.get("number_of_courses"))
        time = int(request.data.get("time_study"))

        data = np.array([[courses, time]])

        prediction = model.predict(data)[0]

        StudentPrediction.objects.create(
            number_of_courses=courses,
            time_study=time,
            prediction=prediction
        )

        return Response({"prediction": prediction})


from rest_framework.views import APIView
from rest_framework.response import Response
from .serializers import RegisterSerializer
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated


class RegisterView(APIView):
    def post(self,request):
        serializers = RegisterSerializer(data = request.data)
        if serializers.is_valid():
            user = serializers.save()
            return Response({"message" :"User registered successfully"},status=status.HTTP_201_CREATED)
        return Response(serializers.errors,status=status.HTTP_400_BAD_REQUEST)
    
class LoginView(APIView):
    def post(self,request):
        username = request.data.get('username')
        password = request.data.get('password')
        user = User.objects.filter(username=username).first()
        if user and user.check_password(password):
            refresht = RefreshToken.for_user(user)
            return Response({
                'refresh': str(refresht),
                'access': str(refresht.access_token)
            })
        return Response({"error":"Invalid credentials"},status = status.HTTP_401_UNAUTHORIZED)
    
class LogoutView(APIView):
    permission_classes = [IsAuthenticated]
    
    def post(self,request):
        try:
            refresh_token = request.data.get('refresh')
            token = RefreshToken(refresh_token)
            token.blacklist()
           
        except Exception as e:
            return Response({"error":"invalid credentials"},status=status.HTTP_400_BAD_REQUEST)
        
        return Response({"message":"user Logged out successfully"},status=status.HTTP_200_OK)
    
    


class ProfileView(APIView):
    permission_classes = [IsAuthenticated]
    
    def get(self,request):
        user = request.user
        return Response({
            "username": user.username,
            "email":user.email
        })
