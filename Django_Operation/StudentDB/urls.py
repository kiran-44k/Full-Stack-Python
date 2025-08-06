from django.urls import path
from StudentDB.views import home,about,register,logout_user
 
urlpatterns = [
    path('',home,name='home'),
    path('about/',about,name='about'),
    path('register/',register,name='register'),
    path('logout/',logout_user,name='logout'),
]
