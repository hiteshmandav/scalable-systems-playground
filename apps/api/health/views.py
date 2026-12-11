from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def health_check(request):
    return Response({
        "status": "healthy",
        "service": "scalable-systems-api",
        "version": "1.0.0"
    })