"""Backend tests for reviews endpoints - iteration 5."""
import os
import requests
import pytest

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://eco-energy-preview.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def created_ids():
    ids = []
    yield ids
    # Cleanup via Mongo
    from pymongo import MongoClient
    from dotenv import load_dotenv
    load_dotenv("/app/backend/.env")
    client = MongoClient(os.environ["MONGO_URL"])
    db = client[os.environ["DB_NAME"]]
    if ids:
        db.reviews.delete_many({"id": {"$in": ids}})
    # extra safety - delete any TEST_ named reviews
    db.reviews.delete_many({"name": {"$regex": "^TEST_"}})


def test_post_review_returns_pending(created_ids):
    resp = requests.post(
        f"{API}/reviews",
        data={
            "name": "TEST_QA_User",
            "city": "TestCity",
            "review": "TEST_ backend automated review",
            "rating": 5,
        },
        timeout=30,
    )
    assert resp.status_code == 200, resp.text
    data = resp.json()
    assert data["status"] == "pending"
    assert data["name"] == "TEST_QA_User"
    assert data["rating"] == 5
    assert "id" in data
    created_ids.append(data["id"])


def test_get_reviews_empty_status_returns_all(created_ids):
    resp = requests.get(f"{API}/reviews?status=", timeout=15)
    assert resp.status_code == 200
    data = resp.json()
    ids = [r["id"] for r in data]
    assert any(rid in ids for rid in created_ids), f"Created review not in list. Got: {data}"


def test_get_reviews_approved_excludes_pending(created_ids):
    resp = requests.get(f"{API}/reviews?status=approved", timeout=15)
    assert resp.status_code == 200
    data = resp.json()
    ids = [r["id"] for r in data]
    for rid in created_ids:
        assert rid not in ids, "Pending review should not be in approved list"


def test_post_review_invalid_rating():
    resp = requests.post(
        f"{API}/reviews",
        data={"name": "TEST_bad", "city": "X", "review": "x", "rating": 10},
        timeout=15,
    )
    assert resp.status_code == 400
