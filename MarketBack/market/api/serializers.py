from rest_framework import serializers
from .models import Item
from django.contrib.auth import get_user_model


class Itemserializer(serializers.ModelSerializer):
    class Meta:
        model = Item 
        fields = '__all__'
        read_only_fields = ['seller'] 

  
    

User = get_user_model()

class Userserializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = '__all__'