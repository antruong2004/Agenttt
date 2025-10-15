# session_store.py
from typing import Optional, Dict

# private store
_session_cache: Dict[str, Dict] = {}

def set_customer(phone: str, data: Dict):
    if not phone:
        return
    _session_cache[phone] = data

def get_customer(phone: str) -> Optional[Dict]:
    return _session_cache.get(phone)

def clear_customer(phone: str):
    _session_cache.pop(phone, None)

def all_customers() -> Dict[str, Dict]:
    return _session_cache
