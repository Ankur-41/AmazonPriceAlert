from PriceAlert.celery import app
from .models import ProductDetails,PriceHistory
from .scraper import get_price
from .notifications import notify


    
@app.task
def send_notification():
    products = ProductDetails.objects.all()
    for product in products:
        product_name = product.product_name
        price = get_price(product.product_url)
        msg = f"{product_name} is now available at ₹{price}"
        if price is None:
            continue
        elif price <= product.target_price:
            if product.user.phone_number:
                notify(product.user.phone_number,msg)
                PriceHistory.objects.create(product=product,price=price)
        else:
            PriceHistory.objects.create(product=product,price=price)
            continue

