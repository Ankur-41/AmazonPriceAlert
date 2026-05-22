from django.urls import path,include
from . import views
from rest_framework.routers import DefaultRouter

router = DefaultRouter()
router.register('products',views.ProductViewSet,basename='products')
router.register('price_history',views.PriceViewSet,basename='price_history')


urlpatterns = [
    path('',include(router.urls)),
    path('price_history_graph/<int:product_id>/',views.price_history_graph,name='price_history_graph'),
]


