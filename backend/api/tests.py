from utils.responses import ok


def test_ok_response_shape():
    response = ok({"status": "healthy"})
    assert response.data["status"] == "healthy"
