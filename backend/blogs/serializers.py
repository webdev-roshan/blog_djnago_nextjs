from rest_framework import serializers
from .models import Blogs, Comments


class CommentSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(
        source='author.fullname', read_only=True)

    class Meta:
        model = Comments
        fields = ['id', 'comment', 'author',
                  'author_name', 'created_at', 'updated_at']
        read_only_fields = ['id', 'author',
                            'author_name', 'created_at', 'updated_at']

    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)


class BlogsSerializer(serializers.ModelSerializer):
    author_name = serializers.CharField(
        source='author.fullname', read_only=True)
    comments = CommentSerializer(many=True, read_only=True)

    class Meta:
        model = Blogs
        fields = ['id', 'title', 'description', 'banner', 'author',
                  'author_name', 'comments', 'created_at', 'updated_at']
        read_only_fields = ['id', 'author', 'author_name',
                            'comments', 'created_at', 'updated_at']

    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)
