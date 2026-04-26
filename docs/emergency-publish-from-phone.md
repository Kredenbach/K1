# Emergency Publish From Phone

Use this when the laptop is about to die.

## Fastest Stable Option: Render

1. Put this folder into GitHub.
2. On your phone, open Render and create a new Web Service from that GitHub repo.
3. Render will detect `render.yaml`.
4. Add environment variable `SAM_GOV_API_KEY` if you have it.
5. Deploy.
6. Open the Render URL on your phone.

The app start command is:

```text
HOST=0.0.0.0 python app/server.py
```

## If You Cannot Use GitHub

Zip this project folder and upload it to any host that can run a Python web app.

Required files:
- `app/server.py`
- `app/static/`
- `data/attachments/`
- `requirements.txt`
- `Procfile` or `render.yaml`

## Important

SQLite is fine for the MVP, but on free hosting the database may reset if the service restarts. For production, move the database to Postgres and put attachments in object storage.

## Immediate Local Phone Access

This only works while the laptop is on and on the same Wi-Fi.

1. Start the app locally.
2. Find the laptop IP address.
3. Open `http://LAPTOP-IP:8766/` from the phone.

This is not a real publish because the laptop must stay awake.
