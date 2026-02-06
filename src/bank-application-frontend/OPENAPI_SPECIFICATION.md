# OpenAPI v3 Specification for CBSA Banking API

This document contains the OpenAPI v3 specification for the CICS Banking Sample Application (CBSA) API endpoints used by the React frontend.

## Usage

Save the YAML content below to a file named `openapi-spec.yaml` to use with API tools like Swagger UI, Postman, or other OpenAPI-compatible tools.

---

## OpenAPI Specification (YAML)

```yaml
openapi: 3.0.3
info:
  title: CICS Banking Sample Application API
  description: |
    RESTful API for the CICS Banking Sample Application (CBSA).
    Provides customer and account management operations.
  version: 1.0.0
  contact:
    name: CBSA Development Team
  license:
    name: Apache 2.0
    url: https://www.apache.org/licenses/LICENSE-2.0.html

servers:
  - url: '{customerServiceUrl}'
    description: Customer Service API
    variables:
      customerServiceUrl:
        default: http://localhost:8080/customer
        description: Base URL for customer service (set via REACT_APP_CUSTOMER_URL)
  - url: '{accountServiceUrl}'
    description: Account Service API
    variables:
      accountServiceUrl:
        default: http://localhost:8080/account
        description: Base URL for account service (set via REACT_APP_ACCOUNT_URL)

tags:
  - name: Customers
    description: Customer management operations
  - name: Accounts
    description: Account management operations

paths:
  /customer:
    post:
      tags:
        - Customers
      summary: Create a new customer
      description: Creates a new customer profile in the banking system
      operationId: createCustomer
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/CustomerCreateRequest'
            example:
              customerName: "Mr John Smith"
              customerAddress: "123 Main Street, London"
              dateOfBirth: "1980-05-15"
              sortCode: "987654"
      responses:
        '201':
          description: Customer created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Customer'
        '400':
          description: Invalid input
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /customer/{customerNumber}:
    get:
      tags:
        - Customers
      summary: Get customer by number
      description: Retrieves a specific customer by their customer number
      operationId: getCustomerByNumber
      parameters:
        - name: customerNumber
          in: path
          required: true
          description: Unique customer identifier
          schema:
            type: string
          example: "1000"
      responses:
        '200':
          description: Customer found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Customer'
        '404':
          description: Customer not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

    put:
      tags:
        - Customers
      summary: Update customer
      description: Updates an existing customer's information
      operationId: updateCustomer
      parameters:
        - name: customerNumber
          in: path
          required: true
          description: Unique customer identifier
          schema:
            type: string
          example: "1000"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/CustomerUpdateRequest'
            example:
              customerName: "Mr John Smith"
              customerAddress: "456 New Street, Manchester"
              dateOfBirth: "1980-05-15"
              sortCode: "987654"
              creditScore: 750
      responses:
        '200':
          description: Customer updated successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Customer'
        '400':
          description: Invalid input
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '404':
          description: Customer not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

    delete:
      tags:
        - Customers
      summary: Delete customer
      description: |
        Deletes a customer from the system.
        Note: Customer must have no associated accounts before deletion.
      operationId: deleteCustomer
      parameters:
        - name: customerNumber
          in: path
          required: true
          description: Unique customer identifier
          schema:
            type: string
          example: "1000"
      responses:
        '200':
          description: Customer deleted successfully
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: "Customer deleted successfully"
        '400':
          description: Customer has associated accounts
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '404':
          description: Customer not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /customer/name:
    get:
      tags:
        - Customers
      summary: Search customers by name
      description: |
        Searches for customers by name (case sensitive).
        Returns up to 10 results. Note: This operation is slower as it's designed to drive Java workload.
      operationId: searchCustomersByName
      parameters:
        - name: name
          in: query
          required: true
          description: Customer name to search for (case sensitive)
          schema:
            type: string
          example: "Smith"
        - name: limit
          in: query
          required: false
          description: Maximum number of results to return
          schema:
            type: integer
            default: 10
            maximum: 10
          example: 10
      responses:
        '200':
          description: Search results
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/CustomerSearchResponse'
        '404':
          description: No customers found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /account:
    post:
      tags:
        - Accounts
      summary: Create a new account
      description: Creates a new account for a customer
      operationId: createAccount
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/AccountCreateRequest'
            example:
              customerNumber: "1000"
              accountType: "CURRENT"
              interestRate: "0.5"
              overdraft: "1000"
              dateOpened: "2024-01-15"
              sortCode: "987654"
      responses:
        '201':
          description: Account created successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Account'
        '400':
          description: Invalid input or customer has reached maximum accounts (10)
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '404':
          description: Customer not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /account/{accountNumber}:
    get:
      tags:
        - Accounts
      summary: Get account by number
      description: Retrieves a specific account by its account number
      operationId: getAccountByNumber
      parameters:
        - name: accountNumber
          in: path
          required: true
          description: Unique account identifier
          schema:
            type: string
          example: "5000"
      responses:
        '200':
          description: Account found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Account'
        '404':
          description: Account not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

    put:
      tags:
        - Accounts
      summary: Update account
      description: Updates an existing account's information
      operationId: updateAccount
      parameters:
        - name: accountNumber
          in: path
          required: true
          description: Unique account identifier
          schema:
            type: string
          example: "5000"
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/AccountUpdateRequest'
            example:
              id: "5000"
              customerNumber: "1000"
              accountType: "CURRENT"
              interestRate: "0.75"
              overdraft: "1500"
              availableBalance: 2500.00
              actualBalance: 2500.00
              dateOpened: "2024-01-15"
              lastStatementDate: "2024-02-01"
              nextStatementDate: "2024-03-01"
              sortCode: "987654"
      responses:
        '200':
          description: Account updated successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Account'
        '400':
          description: Invalid input
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '404':
          description: Account not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

    delete:
      tags:
        - Accounts
      summary: Delete account
      description: Deletes an account from the system
      operationId: deleteAccount
      parameters:
        - name: accountNumber
          in: path
          required: true
          description: Unique account identifier
          schema:
            type: string
          example: "5000"
      responses:
        '200':
          description: Account deleted successfully
          content:
            application/json:
              schema:
                type: object
                properties:
                  message:
                    type: string
                    example: "Account deleted successfully"
        '404':
          description: Account not found
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

  /account/retrieveByCustomerNumber/{customerNumber}:
    get:
      tags:
        - Accounts
      summary: Get accounts by customer number
      description: Retrieves all accounts belonging to a specific customer
      operationId: getAccountsByCustomerNumber
      parameters:
        - name: customerNumber
          in: path
          required: true
          description: Customer number to retrieve accounts for
          schema:
            type: string
          example: "1000"
      responses:
        '200':
          description: Accounts retrieved successfully
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/AccountListResponse'
        '404':
          description: Customer not found or has no accounts
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'
        '500':
          description: Internal server error
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/Error'

components:
  schemas:
    Customer:
      type: object
      required:
        - id
        - customerName
        - customerAddress
        - dateOfBirth
        - sortCode
      properties:
        id:
          type: string
          description: Unique customer identifier
          example: "1000"
        customerName:
          type: string
          description: Full name of the customer with title
          example: "Mr John Smith"
        customerAddress:
          type: string
          description: Customer's address
          example: "123 Main Street, London"
        dateOfBirth:
          type: string
          format: date
          description: Customer's date of birth (YYYY-MM-DD)
          example: "1980-05-15"
        sortCode:
          type: string
          description: Bank sort code
          example: "987654"
        customerCreditScore:
          type: integer
          description: Customer's credit score
          example: 750
        customerCreditScoreReviewDate:
          type: string
          format: date
          description: Next credit score review date (YYYY-MM-DD)
          example: "2024-12-31"

    CustomerCreateRequest:
      type: object
      required:
        - customerName
        - customerAddress
        - dateOfBirth
        - sortCode
      properties:
        customerName:
          type: string
          description: Full name of the customer with title
          example: "Mr John Smith"
        customerAddress:
          type: string
          description: Customer's address
          example: "123 Main Street, London"
        dateOfBirth:
          type: string
          format: date
          description: Customer's date of birth (YYYY-MM-DD)
          example: "1980-05-15"
        sortCode:
          type: string
          description: Bank sort code
          example: "987654"

    CustomerUpdateRequest:
      type: object
      required:
        - customerName
        - customerAddress
        - dateOfBirth
        - sortCode
        - creditScore
      properties:
        customerName:
          type: string
          description: Full name of the customer with title
          example: "Mr John Smith"
        customerAddress:
          type: string
          description: Customer's address
          example: "456 New Street, Manchester"
        dateOfBirth:
          type: string
          format: date
          description: Customer's date of birth (YYYY-MM-DD)
          example: "1980-05-15"
        sortCode:
          type: string
          description: Bank sort code
          example: "987654"
        creditScore:
          type: integer
          description: Customer's credit score
          example: 750

    CustomerSearchResponse:
      type: object
      properties:
        customers:
          type: array
          items:
            $ref: '#/components/schemas/Customer'
          description: Array of customers matching the search criteria

    Account:
      type: object
      required:
        - id
        - customerNumber
        - accountType
        - sortCode
      properties:
        id:
          type: string
          description: Unique account identifier
          example: "5000"
        customerNumber:
          type: string
          description: Customer number this account belongs to
          example: "1000"
        accountType:
          type: string
          enum: [MORTGAGE, ISA, LOAN, SAVING, CURRENT]
          description: Type of account
          example: "CURRENT"
        interestRate:
          type: string
          description: Interest rate for the account
          example: "0.5"
        overdraft:
          type: string
          description: Overdraft limit
          example: "1000"
        availableBalance:
          type: number
          format: double
          description: Available balance in the account
          example: 2500.00
        actualBalance:
          type: number
          format: double
          description: Actual balance in the account
          example: 2500.00
        dateOpened:
          type: string
          format: date
          description: Date the account was opened (YYYY-MM-DD)
          example: "2024-01-15"
        lastStatementDate:
          type: string
          format: date
          description: Date of last statement (YYYY-MM-DD)
          example: "2024-02-01"
        nextStatementDate:
          type: string
          format: date
          description: Date of next statement (YYYY-MM-DD)
          example: "2024-03-01"
        sortCode:
          type: string
          description: Bank sort code
          example: "987654"

    AccountCreateRequest:
      type: object
      required:
        - customerNumber
        - accountType
        - interestRate
        - overdraft
        - dateOpened
        - sortCode
      properties:
        customerNumber:
          type: string
          description: Customer number this account belongs to
          example: "1000"
        accountType:
          type: string
          enum: [MORTGAGE, ISA, LOAN, SAVING, CURRENT]
          description: Type of account
          example: "CURRENT"
        interestRate:
          type: string
          description: Interest rate for the account
          example: "0.5"
        overdraft:
          type: string
          description: Overdraft limit
          example: "1000"
        dateOpened:
          type: string
          format: date
          description: Date the account was opened (YYYY-MM-DD)
          example: "2024-01-15"
        sortCode:
          type: string
          description: Bank sort code
          example: "987654"

    AccountUpdateRequest:
      type: object
      required:
        - id
        - customerNumber
        - accountType
        - interestRate
        - overdraft
        - availableBalance
        - actualBalance
        - dateOpened
        - lastStatementDate
        - nextStatementDate
        - sortCode
      properties:
        id:
          type: string
          description: Unique account identifier
          example: "5000"
        customerNumber:
          type: string
          description: Customer number this account belongs to
          example: "1000"
        accountType:
          type: string
          enum: [MORTGAGE, ISA, LOAN, SAVING, CURRENT]
          description: Type of account
          example: "CURRENT"
        interestRate:
          type: string
          description: Interest rate for the account
          example: "0.75"
        overdraft:
          type: string
          description: Overdraft limit
          example: "1500"
        availableBalance:
          type: number
          format: double
          description: Available balance in the account
          example: 2500.00
        actualBalance:
          type: number
          format: double
          description: Actual balance in the account
          example: 2500.00
        dateOpened:
          type: string
          format: date
          description: Date the account was opened (YYYY-MM-DD)
          example: "2024-01-15"
        lastStatementDate:
          type: string
          format: date
          description: Date of last statement (YYYY-MM-DD)
          example: "2024-02-01"
        nextStatementDate:
          type: string
          format: date
          description: Date of next statement (YYYY-MM-DD)
          example: "2024-03-01"
        sortCode:
          type: string
          description: Bank sort code
          example: "987654"

    AccountListResponse:
      type: object
      properties:
        accounts:
          type: array
          items:
            $ref: '#/components/schemas/Account'
          description: Array of accounts belonging to the customer
        numberOfAccounts:
          type: integer
          description: Total number of accounts for the customer
          example: 3

    Error:
      type: object
      properties:
        message:
          type: string
          description: Error message
          example: "Customer not found"
        code:
          type: string
          description: Error code
          example: "NOT_FOUND"
        timestamp:
          type: string
          format: date-time
          description: Timestamp of the error
          example: "2024-01-15T10:30:00Z"
```

## Notes

### Date Format Conversion
The React frontend converts dates from `DD-MM-YYYY` format (used in the UI) to `YYYY-MM-DD` format (ISO 8601) before sending to the API.

### Business Rules
- Customers cannot be deleted if they have associated accounts
- Maximum of 10 accounts per customer
- Customer name search is case-sensitive and slower (designed for Java workload)

### Environment Configuration
Set these environment variables before running the application:
- `REACT_APP_CUSTOMER_URL` - Base URL for customer service
- `REACT_APP_ACCOUNT_URL` - Base URL for account service

### Account Types
Valid account types are:
- `MORTGAGE`
- `ISA`
- `LOAN`
- `SAVING`
- `CURRENT`