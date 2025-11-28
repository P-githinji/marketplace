from django.urls import path, include
from rest_framework import routers
from .views import ItemViewSet, UserViewSet,RegisterUser,LoginUser

router = routers.DefaultRouter()
router.register(r'items', ItemViewSet)
router.register(r'users', UserViewSet)  # optional

urlpatterns = [
    path('', include(router.urls)),
    path('register/',RegisterUser.as_view()),
    path('login/', LoginUser.as_view())
]