# Quick Start Guide

## Start the Server

```bash
cd src/bank-test-backend
npm start
```

Server will start on: **http://localhost:8080**

## Access Points

- 📚 **API Documentation**: http://localhost:8080/api-docs/
- 📄 **OpenAPI Spec**: http://localhost:8080/openapi
- 🔌 **API Base URL**: http://localhost:8080

## Test Endpoints

### Create Customer
```bash
curl -X POST http://localhost:8080/customer \
  -H "Content-Type: application/json" \
  -d '{
    "customerName": "Mr John Smith",
    "customerAddress": "123 Main Street, London",
    "dateOfBirth": "1980-05-15",
    "sortCode": "987654"
  }'
```

### Get Customer
```bash
curl http://localhost:8080/customer/1000
```

### Create Account
```bash
curl -X POST http://localhost:8080/account \
  -H "Content-Type: application/json" \
  -d '{
    "customerNumber": "1000",
    "accountType": "CURRENT",
    "interestRate": "0.5",
    "overdraft": "1000",
    "dateOpened": "2024-01-15",
    "sortCode": "987654"
  }'
```

## Connect React Frontend

Create `.env` file in `src/bank-application-frontend/`:

```bash
REACT_APP_CUSTOMER_URL=http://localhost:8080/customer
REACT_APP_ACCOUNT_URL=http://localhost:8080/account
```

## Implementation

Edit these files to add business logic:
- `services/CustomersService.js` - Customer operations
- `services/AccountsService.js` - Account operations

See `SETUP_GUIDE.md` for detailed implementation instructions.

## Project Structure

```
src/bank-test-backend/
├── services/          ← IMPLEMENT YOUR LOGIC HERE
├── controllers/       ← Auto-generated (don't modify)
├── api/              ← OpenAPI spec
├── config.js         ← Server configuration
└── index.js          ← Entry point
```

## Common Commands

```bash
# Install dependencies
npm install

# Start server
npm start

# Run with different port
PORT=3000 npm start
```

## Troubleshooting

**Port in use?**
```bash
lsof -i :8080
kill -9 <PID>
```

**CORS issues?**
Check `config.js` - ensure `CORS_ENABLED: true`

**Need help?**
See `SETUP_GUIDE.md` for comprehensive documentation.