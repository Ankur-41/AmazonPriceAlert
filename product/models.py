from django.db import models
from django.conf import settings

# Create your models here.
class ProductDetails(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    product_name = models.CharField(max_length=30)
    product_url = models.URLField()
    target_price = models.IntegerField()

    def __str__(self):
        return f'{self.product_url}'

class PriceHistory(models.Model):
    product = models.ForeignKey(ProductDetails,on_delete=models.CASCADE,related_name='price_history')
    price = models.IntegerField()
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f'{self.price} - {self.date}'



