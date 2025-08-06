from django.http import HttpResponse
from django.shortcuts import render
from student.models import Student
from django.db.models import Q
from .forms import Contact_form

def home(request):
    # return HttpResponse('<h1>Welcome To Django</h1>')
    student = Student.objects.all()#select* from Student
    print(student)
    # student = Student.objects.filter(Q(First_Name = 'Nobitha') | Q(Age__gte = 15))#select* from Student age>15
    # print(student)
    return render(request,'home.html',{'s':student})
def about(request):
    # return HttpResponse('About Page')
     return render(request,'about.html')
def contact(request):
    # return HttpResponse('Contact Page')
    form = Contact_form()
    return render(request,'contact.html',{'form':form})
