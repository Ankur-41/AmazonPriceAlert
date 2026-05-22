import requests
from bs4 import BeautifulSoup


def get_price(url):
    headers = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
    "Accept-Language": "en-IN,en;q=0.9",
    }

    try:
        response = requests.get(url, headers=headers)
    except:
        return None

    soup = BeautifulSoup(response.content, "html.parser")

    whole = soup.select_one(".a-price-whole")
    fraction = soup.select_one(".a-price-fraction")

    if whole and fraction:
        whole_text = whole.text.strip().replace(',', '')
        fraction_text = fraction.text.strip()
        return float(whole_text + fraction_text)
    else:
        return None





