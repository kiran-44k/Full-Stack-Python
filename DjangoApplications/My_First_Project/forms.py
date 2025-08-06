from django import forms

class Contact_form(forms.Form):
    Name = forms.CharField(required=False)
    Email = forms.EmailField(label="Enter your Email")
    FeedBack = forms.CharField(widget=forms.Textarea)
    