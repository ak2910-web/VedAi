import requests

url = 'http://127.0.0.1:5000/ocr'
files = {'image': open('Rishab_photo.png', 'rb')}

response = requests.post(url, files=files)

print("Status Code:", response.status_code)
print("Response:", response.json())
