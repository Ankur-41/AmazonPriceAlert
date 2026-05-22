web: gunicorn PriceAlert.wsgi
worker: celery -A PriceAlert worker --loglevel=info
beat: celery -A PriceAlert beat --loglevel=info