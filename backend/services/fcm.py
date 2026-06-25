import requests
from django.conf import settings


def send_push_notification(tokens, title, body, data=None):
    if not settings.FIREBASE_SERVER_KEY or not tokens:
        return {"sent": 0, "reason": "FCM key or tokens missing."}

    response = requests.post(
        "https://fcm.googleapis.com/fcm/send",
        headers={
            "Authorization": f"key={settings.FIREBASE_SERVER_KEY}",
            "Content-Type": "application/json",
        },
        json={
            "registration_ids": tokens,
            "notification": {"title": title, "body": body},
            "data": data or {},
        },
        timeout=15,
    )
    response.raise_for_status()
    return response.json()
