# CBSA Test Backend - Setup and Implementation Guide

This is a mock API server for the CICS Banking Sample Application (CBSA), generated from the OpenAPI specification using OpenAPI Generator.

## 🚀 Quick Start

### Prerequisites
- Node.js >= 10.6
- npm >= 6.10.0

### Installation

1. **Install dependencies** (already done if you see node_modules):
   ```bash
   npm install
   ```

2. **Start the server**:
   ```bash
   npm start
   ```

3. **Access the API**:
   - API Documentation (Swagger UI): http://localhost:8080/api-docs/
   - OpenAPI Spec: http://localhost:8080/openapi
   - Base URL: http://localhost:8080

## 📁 Project Structure

```
src/bank-test-backend/
├── api/
│   └── openapi.yaml          # OpenAPI specification (auto-generated)
├── controllers/              # Request handlers
│   ├── AccountsController.js
│   ├── CustomersController.js
│   ├── Controller.js         # Base controller logic
│   └── index.js
├── services/                 # Business logic (IMPLEMENT HERE)
│   ├── AccountsService.js    # Account operations
│   ├── CustomersService.js   # Customer operations
│   ├── Service.js            # Base service utilities
│   └── index.js
├── utils/
│   └── openapiRouter.js      # Request routing
├── config.js                 # Server configuration
├── expressServer.js          # Express setup
├── index.js                  # Application entry point
├── logger.js                 # Winston logger
└── package.json
```

## 🔧 Configuration

Edit `config.js` to customize:
- **Port**: Default is 8080
- **Upload directory**: Default is `uploaded_files/`
- **CORS settings**
- **Logging level**

## 📝 Implementation Guide

### Current State
The generated server returns mock responses. Each endpoint in the `services/` directory needs to be implemented with actual business logic.

### Implementing Business Logic

#### 1. Customer Service (`services/CustomersService.js`)

The service currently has stub implementations for:
- `createCustomer` - Create a new customer
- `deleteCustomer` - Delete a customer
- `getCustomerByNumber` - Get customer by ID
- `searchCustomersByName` - Search customers by name
- `updateCustomer` - Update customer information

**Example Implementation Pattern**:

```javascript
// In-memory storage (replace with database)
const customers = new Map();
let nextCustomerId = 1000;

const createCustomer = ({ customerCreateRequest }) => new Promise(
  async (resolve, reject) => {
    try {
      // Generate customer ID
      const customerId = (nextCustomerId++).toString();
      
      // Create customer object
      const customer = {
        id: customerId,
        customerName: customerCreateRequest.customerName,
        customerAddress: customerCreateRequest.customerAddress,
        dateOfBirth: customerCreateRequest.dateOfBirth,
        sortCode: customerCreateRequest.sortCode,
        customerCreditScore: 700, // Default credit score
        customerCreditScoreReviewDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      };
      
      // Store customer
      customers.set(customerId, customer);
      
      // Return success response with 201 status
      resolve(Service.successResponse(customer, 201));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 400,
      ));
    }
  },
);
```

#### 2. Account Service (`services/AccountsService.js`)

The service currently has stub implementations for:
- `createAccount` - Create a new account
- `deleteAccount` - Delete an account
- `getAccountByNumber` - Get account by ID
- `getAccountsByCustomerNumber` - Get all accounts for a customer
- `updateAccount` - Update account information

### Data Storage Options

#### Option 1: In-Memory Storage (Quick Testing)
```javascript
// At the top of service file
const customers = new Map();
const accounts = new Map();
```

**Pros**: Fast, no setup required
**Cons**: Data lost on restart

#### Option 2: JSON File Storage
```javascript
const fs = require('fs').promises;

async function saveData(filename, data) {
  await fs.writeFile(filename, JSON.stringify(data, null, 2));
}

async function loadData(filename) {
  try {
    const data = await fs.readFile(filename, 'utf8');
    return JSON.parse(data);
  } catch (e) {
    return {};
  }
}
```

**Pros**: Persistent, simple
**Cons**: Not suitable for production

#### Option 3: Database (Production Ready)
Consider using:
- **SQLite**: Lightweight, file-based
- **PostgreSQL**: Full-featured relational DB
- **MongoDB**: NoSQL document store

## 🧪 Testing the API

### Using Swagger UI
1. Navigate to http://localhost:8080/api-docs/
2. Expand any endpoint
3. Click "Try it out"
4. Fill in parameters
5. Click "Execute"

### Using curl

**Create a customer**:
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

**Get customer by number**:
```bash
curl http://localhost:8080/customer/1000
```

**Create an account**:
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

### Using Postman
1. Import the OpenAPI spec from http://localhost:8080/openapi
2. Postman will auto-generate a collection with all endpoints

## 🔄 Connecting to the React Frontend

Update the React frontend's environment variables to point to this server:

```bash
# In src/bank-application-frontend/.env
REACT_APP_CUSTOMER_URL=http://localhost:8080/customer
REACT_APP_ACCOUNT_URL=http://localhost:8080/account
```

## 📊 API Endpoints Summary

### Customer Endpoints
- `POST /customer` - Create customer
- `GET /customer/{customerNumber}` - Get customer by ID
- `GET /customer/name?name={name}&limit={limit}` - Search customers
- `PUT /customer/{customerNumber}` - Update customer
- `DELETE /customer/{customerNumber}` - Delete customer

### Account Endpoints
- `POST /account` - Create account
- `GET /account/{accountNumber}` - Get account by ID
- `GET /account/retrieveByCustomerNumber/{customerNumber}` - Get customer's accounts
- `PUT /account/{accountNumber}` - Update account
- `DELETE /account/{accountNumber}` - Delete account

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Find process using port 8080
lsof -i :8080

# Kill the process
kill -9 <PID>

# Or change port in config.js
```

### CORS Issues
If the React frontend can't connect, ensure CORS is enabled in `config.js`:
```javascript
CORS_ENABLED: true
```

### Validation Errors
The server uses `express-openapi-validator` to validate requests against the OpenAPI spec. Check:
- Request body matches schema
- Required fields are present
- Data types are correct
- Date formats are YYYY-MM-DD

## 🔐 Security Considerations

**Current State**: No authentication/authorization implemented

**For Production**:
1. Add authentication middleware
2. Implement JWT tokens
3. Add rate limiting
4. Use HTTPS
5. Validate and sanitize all inputs
6. Add request logging
7. Implement proper error handling

## 📚 Next Steps

1. **Implement Business Logic**: Start with `services/CustomersService.js`
2. **Add Data Storage**: Choose and implement a storage solution
3. **Add Validation**: Implement business rules (e.g., max 10 accounts per customer)
4. **Error Handling**: Improve error messages and status codes
5. **Testing**: Write unit and integration tests
6. **Documentation**: Document your implementation decisions

## 🤝 Development Workflow

1. **Modify OpenAPI Spec**: Edit `openapi-spec.yaml`
2. **Regenerate Code**: Run OpenAPI Generator again (will preserve custom code in services)
3. **Implement Services**: Add business logic in `services/` directory
4. **Test**: Use Swagger UI or curl to test endpoints
5. **Iterate**: Refine based on frontend requirements

## 📖 Additional Resources

- [OpenAPI Generator Documentation](https://openapi-generator.tech/)
- [Express.js Documentation](https://expressjs.com/)
- [express-openapi-validator](https://www.npmjs.com/package/express-openapi-validator)
- [Winston Logger](https://github.com/winstonjs/winston)

## 🆘 Support

For issues with:
- **Generated code**: Check OpenAPI Generator documentation
- **API design**: Review the OpenAPI specification
- **Frontend integration**: Check CORS and environment variables