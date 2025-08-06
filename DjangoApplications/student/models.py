from django.db import models

# Create your models here.
class Student(models.Model):
    image = models.ImageField(upload_to='images',null=True)
    First_Name=models.CharField(max_length=100)
    Last_Name=models.CharField(max_length=100)
    Age=models.IntegerField()
    Email=models.EmailField(unique=True,max_length=50)
    Branch=models.CharField(max_length=50)
    Mobile_No=models.CharField(blank=True,max_length=15)
    DOB=models.CharField(blank=True,)
    Grade = models.CharField(max_length=10,null=True)
    createdAt = models.DateTimeField(auto_now_add=True)
    updatedAt = models.DateTimeField(auto_now=True)


    def __str__(self):
        return self.First_Name