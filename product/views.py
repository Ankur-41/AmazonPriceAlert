import json
from django.shortcuts import render,get_object_or_404
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter
from .models import ProductDetails,PriceHistory
from rest_framework import viewsets,permissions
from .serializers import ProductSerializer,PriceSerializer
from django.core.serializers.json import DjangoJSONEncoder
from django.http import JsonResponse

# Create your views here.
class IsUser(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if hasattr(obj, 'user'):
            return obj.user == request.user
        if hasattr(obj, 'product'):
            return obj.product.user == request.user
        return False


class ProductViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated,IsUser]
    serializer_class = ProductSerializer
    filter_backends = [SearchFilter,DjangoFilterBackend]
    def get_queryset(self):
        return ProductDetails.objects.filter(user=self.request.user)
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class PriceViewSet(viewsets.ModelViewSet):
    permission_classes = [permissions.IsAuthenticated,IsUser]
    serializer_class = PriceSerializer
    def get_queryset(self):
        queryset = PriceHistory.objects.filter(
            product__user=self.request.user
        )

        product_id = self.request.query_params.get(
            'product'
        )

        if product_id:
            queryset = queryset.filter(
                product_id=product_id
            )

        return queryset




def price_history_graph(request, product_id):
    product = get_object_or_404(ProductDetails, id=product_id)
    all_history = product.price_history.all().order_by('date')
    data = [
        {'date': history.date.strftime('%d-%m-%Y'), 'price': history.price}
        for history in all_history
    ]
    return JsonResponse(data, safe=False)

    




