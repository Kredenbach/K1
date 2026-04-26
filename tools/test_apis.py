from __future__ import annotations

import json
import os
import urllib.parse
import urllib.request
from datetime import datetime, timezone, timedelta


def fetch(url: str) -> dict:
    req = urllib.request.Request(url, headers={"Accept": "application/json", "User-Agent": "AgenticScaleCampaignManager/0.1"})
    with urllib.request.urlopen(req, timeout=45) as response:
        return json.loads(response.read().decode("utf-8"))


def test_austender() -> None:
    end = datetime.now(timezone.utc)
    start = end - timedelta(days=7)
    start_value = start.isoformat(timespec="seconds").replace("+00:00", "Z")
    end_value = end.isoformat(timespec="seconds").replace("+00:00", "Z")
    url = (
        "https://api.tenders.gov.au/ocds/findByDates/contractPublished/"
        f"{start_value}/{end_value}"
    )
    data = fetch(url)
    count = len(data.get("releases", [])) if isinstance(data, dict) else 0
    print(f"AusTender OK: {count} releases in response shape")


def test_sam() -> None:
    api_key = os.getenv("SAM_GOV_API_KEY", "").strip()
    if not api_key:
        print("SAM.gov skipped: set SAM_GOV_API_KEY first")
        return
    end = datetime.now(timezone.utc)
    start = end - timedelta(days=7)
    params = {
        "api_key": api_key,
        "postedFrom": start.strftime("%m/%d/%Y"),
        "postedTo": end.strftime("%m/%d/%Y"),
        "limit": 1,
        "organizationName": "DEPT OF DEFENSE",
    }
    url = "https://api.sam.gov/opportunities/v2/search?" + urllib.parse.urlencode(params)
    data = fetch(url)
    print(f"SAM.gov OK: {data.get('totalRecords', 0)} matching records")


if __name__ == "__main__":
    test_austender()
    test_sam()
