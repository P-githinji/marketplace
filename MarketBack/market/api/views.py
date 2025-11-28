from django.shortcuts import render
from rest_framework.response import Response
from .models import Item
from django.shortcuts import get_object_or_404
from api.serializers import Userserializer,Itemserializer
from rest_framework import viewsets
from django.contrib.auth import get_user_model
from rest_framework.permissions import IsAuthenticated
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth import authenticate
from rest_framework.views import APIView
User = get_user_model()
from rest_framework.decorators import action



# Create your views here.
class ItemViewSet(viewsets.ModelViewSet):
    serializer_class = Itemserializer
    queryset = Item.objects.all()
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        #gets all items for the dashboard
        queryset = Item.objects.all()
#filters by category
        category = self.request.query_params.get("category")
        if category:
            queryset = queryset.filter(category__iexact=category)
        return queryset
    
# CUSTOM ROUTE — for seller-only items
    @action(detail=False, methods=["get"], url_path="my-items")
    def my_items(self,request):
        items = Item.objects.filter(seller=request.user)
        serializer = self.get_serializer(items,many=True)
        return Response(serializer.data)


#sets the seller automatically
    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)


class UserViewSet(viewsets.ModelViewSet):
    serializer_class = Userserializer
    queryset = User.objects.all()

#authentification for a new user
class RegisterUser(APIView):
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        if User.objects.filter(username=username).exists():
            return Response({"error": "User already exists"}, status=400)

        user = User.objects.create_user(username=username, password=password)
        user.save()

        refresh = RefreshToken.for_user(user)
        return Response({
            "message": "Registered successfully",
            "token": str(refresh.access_token)
        }, status=201)

#authentification for the logged user(already with an account)
class LoginUser(APIView):
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(username=username, password=password)

        if user is None:
            return Response({"error": "Invalid username or password"}, status=400)

        refresh = RefreshToken.for_user(user)

        return Response({
            "message": "Login success",
            "token": str(refresh.access_token)
        })

