from django.shortcuts import render


def home(request):
    # Renders the event registration page (Home, Register and Confirmation screens)
    return render(request, "index.html")