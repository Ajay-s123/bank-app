from cryptography.fernet import Fernet
from django.conf import settings
import base64
import hashlib

def get_cipher():
    key = base64.urlsafe_b64encode(settings.ENCRYPTION_KEY.ljust(32)[:32])
    return Fernet(key)

def encrypt_data(data):
    if not data:
        return data
    cipher = get_cipher()
    return cipher.encrypt(data.encode()).decode()

def decrypt_data(encrypted_data):
    if not encrypted_data:
        return encrypted_data
    cipher = get_cipher()
    return cipher.decrypt(encrypted_data.encode()).decode()
