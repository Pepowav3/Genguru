import os
import json
import logging
import firebase_admin
from firebase_admin import credentials, firestore

_db = None

def get_db():
    global _db
    if _db is not None:
        return _db
    try:
        sa_json = os.getenv("FIREBASE_SERVICE_ACCOUNT", "")
        if not sa_json:
            logging.error("FIREBASE_SERVICE_ACCOUNT not set")
            return None
        sa_dict = json.loads(sa_json)
        # Fix escaped newlines in private key (common issue with env vars)
        if "private_key" in sa_dict:
            sa_dict["private_key"] = sa_dict["private_key"].replace("\\n", "\n")
        if not firebase_admin._apps:
            cred = credentials.Certificate(sa_dict)
            firebase_admin.initialize_app(cred)
        _db = firestore.client()
        return _db
    except Exception as e:
        logging.error(f"Firebase init error: {e}")
        return None


def sync_raid(raid: dict):
    """Write or update a raid document in Firestore."""
    try:
        db = get_db()
        if db is None:
            return
        db.collection("raids").document(str(raid["id"])).set(raid, merge=True)
    except Exception as e:
        logging.error(f"sync_raid error: {e}")


def increment_claimed(raid_id: int):
    """Increment claimedCount for a raid."""
    try:
        db = get_db()
        if db is None:
            return
        db.collection("raids").document(str(raid_id)).update({
            "claimedCount": firestore.INCREMENT(1)
        })
    except Exception as e:
        logging.error(f"increment_claimed error: {e}")
