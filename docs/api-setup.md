# API Setup

## AusTender

AusTender does not need an API key for the OCDS contract notice API used by this MVP.

Live endpoint pattern:

```text
https://api.tenders.gov.au/ocds/findByDates/contractPublished/{start}/{end}
```

The app uses this in server mode when you click **Run AusTender scan**.

## SAM.gov / US Defence

SAM.gov requires a public API key.

Get it from SAM.gov:

1. Sign in to SAM.gov.
2. Go to your account/API or Data Services area.
3. Generate a public API key.
4. Paste it into the app's **SAM.gov / US defence** scan form.

Live endpoint:

```text
https://api.sam.gov/opportunities/v2/search
```

Required parameters include:

- `api_key`
- `postedFrom`
- `postedTo`
- `limit`

For defence scans, the app defaults to:

```text
organizationName=DEPT OF DEFENSE
```

## Server Mode Required

Real API calls require the server version of the app:

```powershell
.\run_app.bat
```

Then open:

```text
http://127.0.0.1:8765
```

The file-only app can simulate scans, but cannot safely store secrets or call all APIs directly.
