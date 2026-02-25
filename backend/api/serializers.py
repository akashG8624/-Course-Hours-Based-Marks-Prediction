from rest_framework import serializers
from .models import StudentData , StudentPrediction
from django.contrib.auth.models import User 



class StudentDataSerializer(serializers.ModelSerializer):

    class Meta:
        model = StudentData
        fields = "__all__"

    def validate_marks(self, value):
        if value < 0 or value > 100:
            raise serializers.ValidationError("Marks must be between 0 and 100.")
        return value

    def validate_number_of_courses(self, value):
        if value <= 0:
            raise serializers.ValidationError("Number of courses must be positive.")
        return value
    
class StudentPredictionSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentPrediction
        fields = "__all__"
        
        
class RegisterSerializer(serializers.ModelSerializer):
    password2 = serializers.CharField(write_only=True)

    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password2']

    def validate(self, attrs):
        if attrs['password'] != attrs['password2']:
            raise serializers.ValidationError({"password": "Passwords do not match"})
        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')
        return User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password']
        )
        

         