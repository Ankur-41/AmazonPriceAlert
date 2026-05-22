from django.contrib import admin
from .models import ProductDetails,PriceHistory

# Register your models here.
admin.site.register(ProductDetails)
admin.site.register(PriceHistory)
