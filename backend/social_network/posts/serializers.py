from rest_framework import serializers
from .models import Post



class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ['id', 'user', 'image', 'description', 'likes', 'dislikes', 'created_at']
        read_only_fields = ['user', 'likes', 'dislikes', 'created_at']

    def validate_image(self, value):
        if value.size > 5 * 1024 * 1024:  # 5MB max
            raise serializers.ValidationError("Image size should be less than 5MB.")
        if not value.content_type.startswith("image/"):
            raise serializers.ValidationError("Only image files are allowed.")
        return value