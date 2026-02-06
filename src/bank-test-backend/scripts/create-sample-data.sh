#!/bin/bash

# Script to create sample customer and account data for the banking API
# Usage: ./scripts/create-sample-data.sh [base_url]
# Default base_url: http://localhost:8080

BASE_URL="${1:-http://localhost:8080}"

echo "=========================================="
echo "Creating Sample Banking Data"
echo "=========================================="
echo "Target API: $BASE_URL"
echo ""

# Color codes for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to make API call and check response
make_request() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    echo -e "${BLUE}Creating: $description${NC}"
    
    response=$(curl -s -w "\n%{http_code}" -X "$method" \
        -H "Content-Type: application/json" \
        -d "$data" \
        "$BASE_URL$endpoint")
    
    http_code=$(echo "$response" | tail -n1)
    body=$(echo "$response" | sed '$d')
    
    if [ "$http_code" -ge 200 ] && [ "$http_code" -lt 300 ]; then
        echo -e "${GREEN}✓ Success (HTTP $http_code)${NC}"
        echo "$body" | python3 -m json.tool 2>/dev/null || echo "$body"
        echo ""
        return 0
    else
        echo -e "${RED}✗ Failed (HTTP $http_code)${NC}"
        echo "$body"
        echo ""
        return 1
    fi
}

echo "=========================================="
echo "Step 1: Creating Customers"
echo "=========================================="
echo ""

# Customer 1: John Smith
make_request POST "/customer" '{
  "customerName": "Mr John Smith",
  "customerAddress": "123 Main Street, London",
  "dateOfBirth": "1980-05-15"
}' "Customer: Mr John Smith"

# Customer 2: Jane Doe
make_request POST "/customer" '{
  "customerName": "Mrs Jane Doe",
  "customerAddress": "456 Oak Avenue, Manchester",
  "dateOfBirth": "1985-08-20"
}' "Customer: Mrs Jane Doe"

# Customer 3: Robert Johnson
make_request POST "/customer" '{
  "customerName": "Mr Robert Johnson",
  "customerAddress": "789 Elm Road, Birmingham",
  "dateOfBirth": "1975-03-10"
}' "Customer: Mr Robert Johnson"

# Customer 4: Sarah Williams
make_request POST "/customer" '{
  "customerName": "Ms Sarah Williams",
  "customerAddress": "321 Pine Street, Edinburgh",
  "dateOfBirth": "1990-11-25"
}' "Customer: Ms Sarah Williams"

# Customer 5: Michael Brown
make_request POST "/customer" '{
  "customerName": "Mr Michael Brown",
  "customerAddress": "654 Maple Drive, Glasgow",
  "dateOfBirth": "1978-07-08"
}' "Customer: Mr Michael Brown"

echo "=========================================="
echo "Step 2: Creating Accounts"
echo "=========================================="
echo ""

# Accounts for Customer 1001 (John Smith)
make_request POST "/account" '{
  "customerNumber": "1001",
  "accountType": "CURRENT",
  "interestRate": "0.75",
  "overdraft": "1500"
}' "Current Account for John Smith"

make_request POST "/account" '{
  "customerNumber": "1001",
  "accountType": "SAVING",
  "interestRate": "2.5",
  "overdraft": "0"
}' "Savings Account for John Smith"

# Accounts for Customer 1002 (Jane Doe)
make_request POST "/account" '{
  "customerNumber": "1002",
  "accountType": "CURRENT",
  "interestRate": "0.5",
  "overdraft": "1000"
}' "Current Account for Jane Doe"

make_request POST "/account" '{
  "customerNumber": "1002",
  "accountType": "ISA",
  "interestRate": "3.0",
  "overdraft": "0"
}' "ISA Account for Jane Doe"

# Accounts for Customer 1003 (Robert Johnson)
make_request POST "/account" '{
  "customerNumber": "1003",
  "accountType": "MORTGAGE",
  "interestRate": "4.5",
  "overdraft": "0"
}' "Mortgage Account for Robert Johnson"

make_request POST "/account" '{
  "customerNumber": "1003",
  "accountType": "CURRENT",
  "interestRate": "0.5",
  "overdraft": "2000"
}' "Current Account for Robert Johnson"

# Accounts for Customer 1004 (Sarah Williams)
make_request POST "/account" '{
  "customerNumber": "1004",
  "accountType": "CURRENT",
  "interestRate": "0.75",
  "overdraft": "1000"
}' "Current Account for Sarah Williams"

make_request POST "/account" '{
  "customerNumber": "1004",
  "accountType": "SAVING",
  "interestRate": "2.75",
  "overdraft": "0"
}' "Savings Account for Sarah Williams"

# Accounts for Customer 1005 (Michael Brown)
make_request POST "/account" '{
  "customerNumber": "1005",
  "accountType": "CURRENT",
  "interestRate": "0.5",
  "overdraft": "500"
}' "Current Account for Michael Brown"

make_request POST "/account" '{
  "customerNumber": "1005",
  "accountType": "LOAN",
  "interestRate": "5.5",
  "overdraft": "0"
}' "Loan Account for Michael Brown"

echo "=========================================="
echo "Summary"
echo "=========================================="
echo ""
echo "Sample data creation complete!"
echo ""
echo "To verify the data, run:"
echo "  curl $BASE_URL/customer/1001 | python3 -m json.tool"
echo "  curl $BASE_URL/customer/1001/account | python3 -m json.tool"
echo ""
echo "Data is persisted in:"
echo "  - data/customers.json"
echo "  - data/accounts.json"
echo ""

# Made with Bob
