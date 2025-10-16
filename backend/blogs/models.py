from django.db import models
from django.conf import settings


class Blogs(models.Model):
    title = models.CharField(max_length=200, blank=False)
    description = models.TextField()
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="blogs"
    )
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    banner = models.URLField()

    def __str__(self):
        return self.title

    class Meta:
        ordering = ["-created_at"]


class Comments(models.Model):
    blog = models.ForeignKey(
        Blogs,
        on_delete=models.CASCADE,
        related_name="comments"
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="comments"
    )
    comment = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"Comment by {self.author.fullname} on {self.blog.title}"

    class Meta:
        ordering = ['-created_at']
