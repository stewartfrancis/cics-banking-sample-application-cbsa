# React Application API Endpoints Documentation

This document describes all server endpoints called by the CBSA React frontend application.

## Configuration

The application uses two environment variables to configure base URLs:

- `REACT_APP_CUSTOMER_URL` - Customer service base URL
- `REACT_APP_ACCOUNT_URL` - Account service base URL

These should be configured in your environment before running the application.

---

## Customer Service Endpoints

### 1. Create Customer

**Purpose:** Creates a new customer profile

- **Method:** `POST`
- **Endpoint:** `${REACT_APP_CUSTOMER_URL}`
- **Source:** [`CustomerCreationPage.js:85`](src/content/CustomerCreationPage/CustomerCreationPage.js#L85)
- **Request Body:**
  ```json
  {
    "customerAddress": "string",
    "dateOfBirth": "YYYY-MM-DD",
    "sortCode": "string",
    "customerName": "string"
  }
  ```
- **Response:** Returns customer object with generated `id`

---

### 2. Get Customer by Number

**Purpose:** Retrieves a specific customer by their customer number

- **Method:** `GET`
- **Endpoint:** `${REACT_APP_CUSTOMER_URL}/${customerNumber}`
- **Source:** [`CustomerDetailsPage.js:123`](src/content/CustomerDetailsPage/CustomerDetailsPage.js#L123)
- **Path Parameters:**
  - `customerNumber` - The unique customer identifier
- **Response:** Returns customer object with all details

---

### 3. Search Customers by Name

**Purpose:** Searches for customers by name (returns up to 10 results)

- **Method:** `GET`
- **Endpoint:** `${REACT_APP_CUSTOMER_URL}/name?name=${searchQuery}&limit=10`
- **Source:** [`CustomerDetailsPage.js:79`](src/content/CustomerDetailsPage/CustomerDetailsPage.js#L79)
- **Query Parameters:**
  - `name` - Customer name to search for (case sensitive)
  - `limit` - Maximum number of results (fixed at 10)
- **Response:** Returns array of customer objects in `customers` field

---

### 4. Update Customer

**Purpose:** Updates an existing customer's information

- **Method:** `PUT`
- **Endpoint:** `${REACT_APP_CUSTOMER_URL}/${customerNumber}`
- **Source:** [`CustomerDetailsTable.js:170`](src/content/CustomerDetailsPage/CustomerDetailsTable.js#L170)
- **Path Parameters:**
  - `customerNumber` - The unique customer identifier
- **Request Body:**
  ```json
  {
    "customerAddress": "string",
    "creditScore": "number",
    "dateOfBirth": "YYYY-MM-DD",
    "sortCode": "string",
    "customerName": "string"
  }
  ```
- **Response:** Returns updated customer object

---

### 5. Delete Customer

**Purpose:** Deletes a customer (only if they have no associated accounts)

- **Method:** `DELETE`
- **Endpoint:** `${REACT_APP_CUSTOMER_URL}/${customerNumber}`
- **Source:** [`CustomerDeleteTables.js:133`](src/content/CustomerDeletePage/CustomerDeleteTables.js#L133)
- **Path Parameters:**
  - `customerNumber` - The unique customer identifier
- **Prerequisites:** Customer must have zero accounts before deletion
- **Response:** Confirmation of deletion

---

## Account Service Endpoints

### 1. Create Account

**Purpose:** Creates a new account for a customer

- **Method:** `POST`
- **Endpoint:** `${REACT_APP_ACCOUNT_URL}`
- **Source:** [`AccountCreationPage.js:87`](src/content/AccountCreationPage/AccountCreationPage.js#L87)
- **Request Body:**
  ```json
  {
    "interestRate": "string",
    "dateOpened": "YYYY-MM-DD",
    "overdraft": "string",
    "accountType": "string",
    "customerNumber": "string",
    "sortCode": "string"
  }
  ```
- **Account Types:** MORTGAGE, ISA, LOAN, SAVING, CURRENT
- **Response:** Returns account object with generated `id`

---

### 2. Get Account by Number

**Purpose:** Retrieves a specific account by its account number

- **Method:** `GET`
- **Endpoint:** `${REACT_APP_ACCOUNT_URL}/${accountNumber}`
- **Source:** [`AccountDetailsPage.js:74`](src/content/AccountDetailsPage/AccountDetailsPage.js#L74)
- **Path Parameters:**
  - `accountNumber` - The unique account identifier
- **Response:** Returns account object with all details

---

### 3. Get Accounts by Customer Number

**Purpose:** Retrieves all accounts belonging to a specific customer

- **Method:** `GET`
- **Endpoint:** `${REACT_APP_ACCOUNT_URL}/retrieveByCustomerNumber/${customerID}`
- **Source:** [`CustomerDetailsPage.js:165`](src/content/CustomerDetailsPage/CustomerDetailsPage.js#L165)
- **Path Parameters:**
  - `customerID` - The customer number
- **Response:** Returns object with:
  - `accounts` - Array of account objects
  - `numberOfAccounts` - Total count of accounts

---

### 4. Update Account

**Purpose:** Updates an existing account's information

- **Method:** `PUT`
- **Endpoint:** `${REACT_APP_ACCOUNT_URL}/${accountNumber}`
- **Source:** [`AccountDetailsTable.js:188`](src/content/AccountDetailsPage/AccountDetailsTable.js#L188)
- **Path Parameters:**
  - `accountNumber` - The unique account identifier
- **Request Body:**
  ```json
  {
    "interestRate": "string",
    "lastStatementDate": "YYYY-MM-DD",
    "nextStatementDate": "YYYY-MM-DD",
    "dateOpened": "YYYY-MM-DD",
    "actualBalance": "number",
    "overdraft": "string",
    "accountType": "string",
    "id": "string",
    "customerNumber": "string",
    "sortCode": "string",
    "availableBalance": "number"
  }
  ```
- **Response:** Returns updated account object

---

### 5. Delete Account

**Purpose:** Deletes an account

- **Method:** `DELETE`
- **Endpoint:** `${REACT_APP_ACCOUNT_URL}/${accountNumber}`
- **Source:** [`CustomerDeleteTables.js:159`](src/content/CustomerDeletePage/CustomerDeleteTables.js#L159)
- **Path Parameters:**
  - `accountNumber` - The unique account identifier
- **Response:** Confirmation of deletion

---

## Summary

The application implements a complete CRUD (Create, Read, Update, Delete) interface for both customers and accounts:

### Customer Endpoints (5 total)
1. **POST** `/` - Create customer
2. **GET** `/{customerNumber}` - Get customer by ID
3. **GET** `/name?name={name}&limit=10` - Search customers by name
4. **PUT** `/{customerNumber}` - Update customer
5. **DELETE** `/{customerNumber}` - Delete customer

### Account Endpoints (5 total)
1. **POST** `/` - Create account
2. **GET** `/{accountNumber}` - Get account by ID
3. **GET** `/retrieveByCustomerNumber/{customerID}` - Get accounts by customer
4. **PUT** `/{accountNumber}` - Update account
5. **DELETE** `/{accountNumber}` - Delete account

## Technical Notes

- All API calls use the **Axios** library for HTTP requests
- Date formats are converted from `DD-MM-YYYY` (UI) to `YYYY-MM-DD` (API) before sending
- The customer name search is noted to be slower as it's designed to drive Java workload
- Customers cannot be deleted if they have associated accounts
- Maximum of 10 accounts per customer is enforced
- Error handling includes network errors and response errors