# Enquiry Form API Documentation

## Overview

A complete enquiry form system for collecting user inquiries with name and phone number. The system includes admin management features for tracking and managing enquiries.

## Database Schema

### Enquiries Table

- **id**: Auto-incrementing primary key
- **name**: User's full name (required, 2-100 characters)
- **phone_number**: User's phone number (required, 10-digit Indian format)
- **status**: Enquiry status (pending, contacted, converted, rejected)
- **notes**: Admin notes about the enquiry
- **created_at**: Timestamp when enquiry was created
- **updated_at**: Timestamp when enquiry was last updated

## API Endpoints

### Public Endpoints

#### Submit Enquiry

```
POST /api/v1/enquiry
```

**Request Body:**

```json
{
  "name": "John Doe",
  "phoneNumber": "9876543210"
}
```

**Success Response (201):**

```json
{
  "success": true,
  "message": "Enquiry submitted successfully! We will contact you soon.",
  "data": {
    "id": 1,
    "name": "John Doe",
    "phoneNumber": "9876543210",
    "createdAt": "2025-12-18T06:00:00.000Z"
  }
}
```

**Validation Rules:**

- Name: Required, 2-100 characters
- Phone Number: Required, must be a valid 10-digit Indian phone number (starts with 6-9)

---

### Admin Endpoints (Requires Authentication & Admin Role)

#### Get All Enquiries

```
GET /api/v1/enquiry?status=pending&page=1&limit=10
```

**Query Parameters:**

- `status` (optional): Filter by status (pending, contacted, converted, rejected)
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Success Response (200):**

```json
{
  "success": true,
  "message": "Enquiries fetched successfully",
  "data": {
    "enquiries": [
      {
        "id": 1,
        "name": "John Doe",
        "phoneNumber": "9876543210",
        "status": "pending",
        "notes": null,
        "createdAt": "2025-12-18T06:00:00.000Z",
        "updatedAt": "2025-12-18T06:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 50,
      "page": 1,
      "limit": 10,
      "totalPages": 5
    }
  }
}
```

---

#### Get Single Enquiry

```
GET /api/v1/enquiry/:id
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Enquiry fetched successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "phoneNumber": "9876543210",
    "status": "pending",
    "notes": null,
    "createdAt": "2025-12-18T06:00:00.000Z",
    "updatedAt": "2025-12-18T06:00:00.000Z"
  }
}
```

---

#### Update Enquiry

```
PUT /api/v1/enquiry/:id
```

**Request Body:**

```json
{
  "status": "contacted",
  "notes": "Called the customer, interested in MERN stack course"
}
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Enquiry updated successfully",
  "data": {
    "id": 1,
    "name": "John Doe",
    "phoneNumber": "9876543210",
    "status": "contacted",
    "notes": "Called the customer, interested in MERN stack course",
    "createdAt": "2025-12-18T06:00:00.000Z",
    "updatedAt": "2025-12-18T06:15:00.000Z"
  }
}
```

---

#### Delete Enquiry

```
DELETE /api/v1/enquiry/:id
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Enquiry deleted successfully"
}
```

---

#### Get Enquiry Statistics

```
GET /api/v1/enquiry/stats
```

**Success Response (200):**

```json
{
  "success": true,
  "message": "Enquiry statistics fetched successfully",
  "data": {
    "total": 150,
    "pending": 45,
    "contacted": 60,
    "converted": 30,
    "rejected": 15
  }
}
```

---

## Status Values

- **pending**: New enquiry, not yet contacted
- **contacted**: Customer has been contacted
- **converted**: Customer has enrolled/purchased
- **rejected**: Enquiry rejected or customer not interested

## Error Responses

### Validation Error (400)

```json
{
  "success": false,
  "message": "Please enter a valid 10-digit Indian phone number"
}
```

### Not Found (404)

```json
{
  "success": false,
  "message": "Enquiry not found"
}
```

### Unauthorized (401)

```json
{
  "success": false,
  "message": "Unauthorized access"
}
```

### Server Error (500)

```json
{
  "success": false,
  "message": "Failed to submit enquiry. Please try again later."
}
```

---

## Files Created

1. **Model**: `backend/enquiry/enquiry.model.js`
2. **Controller**: `backend/enquiry/enquiry.controller.js`
3. **Routes**: `backend/enquiry/enquiry.route.js`
4. **Migration**: `backend/migrations/20251218061500-create-enquiries.cjs`

## Integration

The enquiry routes have been registered in `server.js`:

```javascript
app.use("/api/v1/enquiry", enquiryRoute);
```

## Usage Example

### Frontend Form Submission

```javascript
const submitEnquiry = async (formData) => {
  try {
    const response = await fetch("http://localhost:8000/api/v1/enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        phoneNumber: formData.phoneNumber,
      }),
    });

    const data = await response.json();

    if (data.success) {
      console.log("Enquiry submitted successfully!");
    }
  } catch (error) {
    console.error("Error submitting enquiry:", error);
  }
};
```

---

## Notes

- The public endpoint (`POST /api/v1/enquiry`) does not require authentication
- All admin endpoints require both authentication and admin role
- Phone numbers are validated to ensure they are valid 10-digit Indian numbers
- The system includes pagination for listing enquiries
- Status tracking helps manage the enquiry lifecycle
