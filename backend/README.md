# Backend (FastAPI)

## Setup

1. Install dependencies:
   ```sh
   pip install -r requirements.txt
   ```
2. Run the server:
   ```sh
   uvicorn main:app --reload
   ```

## API

### GET /status
Returns JSON:
```
{
  "status": "in-progress" | "success" | "failure",
  "details": "..."
}
```
