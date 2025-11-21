import uuid
from django.db import models
from django.contrib.auth.models import AbstractUser
from django.core.validators import FileExtensionValidator

class User(AbstractUser):
    
    full_name = models.CharField(max_length=255,default='user')
    email = models.EmailField(unique=True)
    date_of_birth = models.DateField()
    profile_picture = models.ImageField(
        upload_to='profile_pictures/',
        validators=[FileExtensionValidator(allowed_extensions=['jpg', 'jpeg', 'png'])],
        blank=True,
        null=True,
        default='profile_pictures/default.png' 
    )
    share_token = models.UUIDField(default=uuid.uuid4, unique=True, editable=False)
    
    
    REQUIRED_FIELDS = ['email','date_of_birth']


    def __str__(self):
        return self.email
