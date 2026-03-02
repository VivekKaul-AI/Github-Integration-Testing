# In-memory status storage and logic

_status = {
    "status": "in-progress",  # Possible: in-progress, success, failure
    "details": "Code generation started. Waiting for completion..."
}

def get_status():
    return _status

def update_status(status, details=None):
    _status["status"] = status
    if details is not None:
        _status["details"] = details
