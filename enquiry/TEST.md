# Test Enquiry API

## Test the public endpoint (no authentication required)

### Using curl:

```bash
curl -X POST http://localhost:8000/api/v1/enquiry \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"phoneNumber\":\"9876543210\"}"
```

### Using PowerShell:

```powershell
$body = @{
    name = "Test User"
    phoneNumber = "9876543210"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:8000/api/v1/enquiry" -Method POST -Body $body -ContentType "application/json"
```

### Expected Response:

```json
{
  "success": true,
  "message": "Enquiry submitted successfully! We will contact you soon.",
  "data": {
    "id": 1,
    "name": "Test User",
    "phoneNumber": "9876543210",
    "createdAt": "2025-12-18T06:00:00.000Z"
  }
}
```

## Test validation errors

### Invalid phone number:

```bash
curl -X POST http://localhost:8000/api/v1/enquiry \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"phoneNumber\":\"123\"}"
```

### Missing fields:

```bash
curl -X POST http://localhost:8000/api/v1/enquiry \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\"}"
```
