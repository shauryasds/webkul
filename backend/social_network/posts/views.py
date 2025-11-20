from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
from .models import Post
from .serializers import PostSerializer

class PostListCreateView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        posts = Post.objects.all().order_by('-created_at')
        serializer = PostSerializer(posts, many=True)
        return Response(serializer.data, status=200)

    def post(self, request):
        serializer = PostSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)


class PostDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def delete(self, request, pk):
        try:
            post = Post.objects.get(pk=pk, user=request.user)
        except Post.DoesNotExist:
            return Response({"error": "Post not found or not yours"}, status=404)

        post.delete()
        return Response({"message": "Post deleted"}, status=200)


class LikeView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        try:
            post = Post.objects.get(pk=pk)
        except Post.DoesNotExist:
            return Response({"error": "Post not found"}, status=404)

        post.likes += 1
        post.save()
        return Response({"likes": post.likes}, status=200)


class DislikeView(APIView):
    permission_classes = [IsAuthenticated]

    def patch(self, request, pk):
        try:
            post = Post.objects.get(pk=pk)
        except Post.DoesNotExist:
            return Response({"error": "Post not found"}, status=404)

        post.dislikes += 1
        post.save()
        return Response({"dislikes": post.dislikes}, status=200)


# posts/views.py
class PostDetailView(APIView):
    permission_classes = [IsAuthenticated]

    def get_object(self, pk, user=None):
        try:
            if user:
                return Post.objects.get(pk=pk, user=user)
            return Post.objects.get(pk=pk)
        except Post.DoesNotExist:
            return None

    def delete(self, request, pk):
        post = self.get_object(pk, user=request.user)
        if not post:
            return Response({"error": "Post not found or not yours"}, status=404)
        post.delete()
        return Response({"message": "Post deleted"}, status=200)

    def patch(self, request, pk):
        post = self.get_object(pk, user=request.user)
        if not post:
            return Response({"error": "Post not found or not yours"}, status=404)
        serializer = PostSerializer(post, data=request.data, partial=True)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=200)
        return Response(serializer.errors, status=400)
