from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
from rest_framework_simplejwt.tokens import RefreshToken

from .models import StudentProfile, Resume, Note, JobApplication

User = get_user_model()


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True)
    password2 = serializers.CharField(write_only=True, required=True)

    class Meta:
        model = User
        fields = ('id', 'username', 'email', 'password', 'password2')
        extra_kwargs = {
            'username': {'required': True},
            'email': {'required': True},
        }

    def validate(self, attrs):
        if attrs.get('password') != attrs.get('password2'):
            raise serializers.ValidationError({'password2': 'Passwords do not match.'})
        validate_password(attrs.get('password'))
        return attrs

    def create(self, validated_data):
        validated_data.pop('password2')

        username = validated_data.get('username')
        email = validated_data.get('email')

        # Enforce: one account per email (frontend can be bypassed)
        if User.objects.filter(email=email).exists():
            raise serializers.ValidationError(
                {'email': 'Email already exists. Please login.'}
            )

        user = User(username=username, email=email)
        user.set_password(validated_data.get('password'))
        user.save()
        return user



class LoginResponseSerializer(serializers.Serializer):
    refresh = serializers.CharField()
    access = serializers.CharField()


class StudentProfileSerializer(serializers.ModelSerializer):
    fullName = serializers.CharField(source='full_name', required=False, allow_blank=True)
    graduationYear = serializers.CharField(
        source='graduation_year',
        required=False,
        allow_blank=True,
    )

    class Meta:
        model = StudentProfile
        fields = (
            'fullName',
            'email',
            'college',
            'course',
            'graduationYear',
            'phone',
            'skills',
            'linkedin',
            'github',
            'bio',
        )
        extra_kwargs = {
            field: {'required': False, 'allow_blank': True}
            for field in fields
            if field not in {'fullName', 'graduationYear'}
        }


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
        'user': {
            'id': user.id,
            'username': user.username,
            'email': user.email,
        },
    }


class ResumeSerializer(serializers.ModelSerializer):
    fullName = serializers.CharField(source='full_name', required=False, allow_blank=True)
    targetJobTitle = serializers.CharField(source='target_job_title', required=False, allow_blank=True)

    class Meta:
        model = Resume
        fields = ('id', 'fullName', 'targetJobTitle', 'data', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class NoteSerializer(serializers.ModelSerializer):
    class Meta:
        model = Note
        fields = ('id', 'title', 'content', 'color', 'created_at', 'updated_at')
        read_only_fields = ('id', 'created_at', 'updated_at')


class JobApplicationSerializer(serializers.ModelSerializer):
    dateApplied = serializers.CharField(source='date_applied', required=False, allow_blank=True)
    nextStep = serializers.CharField(source='next_step', required=False, allow_blank=True)

    class Meta:
        model = JobApplication
        fields = (
            'id',
            'company',
            'role',
            'status',
            'dateApplied',
            'nextStep',
            'notes',
            'salary',
            'created_at',
            'updated_at',
        )
        read_only_fields = ('id', 'created_at', 'updated_at')

