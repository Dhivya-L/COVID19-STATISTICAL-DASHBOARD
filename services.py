import requests

BASE_URL = "https://disease.sh/v3/covid-19"

def get_global_data():
    response = requests.get(BASE_URL + "/all")
    return response.json()

def get_country_data():
    response = requests.get(BASE_URL + "/countries")
    return response.json()

def get_history():
    response = requests.get(BASE_URL + "/historical/all?lastdays=30")
    return response.json()