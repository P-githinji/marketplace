from django.db import models

from django.conf import settings
from django.contrib.auth.models import AbstractUser




# Create your models here.
class User(AbstractUser):
     phone_number = models.CharField(max_length=15, blank=True, null=True)
     def __str__(self):
        return self.username# name of a specific user


class Item(models.Model):
       CATEGORY_CHOICES = [
              
     ('electronics','Electronics'),
     ('furniture','Furniture'),
     ('services','Services'),

       ]
       seller = models.ForeignKey(settings.AUTH_USER_MODEL,  # links to your CustomUser
                                  on_delete=models.CASCADE, #if user is deleted delete item
                                  related_name="items")
       
       name = models.CharField(max_length=100)
       description = models.TextField()
       price = models.DecimalField(max_digits=20, decimal_places=0)
       image = models.ImageField(upload_to='items/', blank=True, null=True)
       
       category = models.CharField(max_length=50,choices=CATEGORY_CHOICES)
       created_at = models.DateTimeField(auto_now_add=True)

       def __str__(self):
              return self.name #returns the name  of a specific item
       

