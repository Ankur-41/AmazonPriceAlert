from twilio.rest import Client
from decouple import config


def notify(to_number,message):
    ACCOUNT_SID = config('TWILIO_ACCOUNT_SID')
    AUTH_TOKEN = config('TWILIO_AUTH_TOKEN')
    PHONE_NUMBER = config('TWILIO_PHONE_NUMBER')

    client = Client(ACCOUNT_SID, AUTH_TOKEN)

    message = client.messages.create(
        body=message,
        from_=PHONE_NUMBER,
        to=to_number   
    )



