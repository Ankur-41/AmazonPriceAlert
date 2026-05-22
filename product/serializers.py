from rest_framework import serializers
from .models import ProductDetails,PriceHistory


class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductDetails
        fields = ['id','product_url','target_price','product_name']


class PriceSerializer(serializers.ModelSerializer):
    class Meta:
        model = PriceHistory
        fields = '__all__'
        read_only_fields = ['date','price']







