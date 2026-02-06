# Data Storage Documentation

## Overview

This API server uses **file-based JSON storage** for persisting customer and account data. Data is stored in the `data/` directory as JSON files.

## Storage Location

```
src/bank-test-backend/
└── data/
    ├── customers.json    # Customer data
    └── accounts.json     # Account data
```

**Note**: The `data/` directory is excluded from version control (see `.gitignore`).

## Data Files

### customers.json

Stores customer records as a JSON object where keys are customer IDs and values are customer objects.

**Structure**:
```json
{
  "1000": {
    "id": "1000",
    "customerName": "Mr John Smith",
    "customerAddress": "123 Main Street, London",
    "dateOfBirth": "1980-05-15",
    "sortCode": "987654",
    "customerCreditScore": 700,
    "customerCreditScoreReviewDate": "2025-02-06"
  },
  "1001": {
    "id": "1001",
    "customerName": "Mrs Jane Doe",
    "customerAddress": "456 Oak Avenue, Manchester",
    "dateOfBirth": "1985-08-20",
    "sortCode": "987654",
    "customerCreditScore": 750,
    "customerCreditScoreReviewDate": "2025-02-06"
  }
}
```

**Fields**:
- `id` (string): Unique customer identifier (starts at 1000)
- `customerName` (string): Full name with title
- `customerAddress` (string): Customer's address
- `dateOfBirth` (string): Date in YYYY-MM-DD format
- `sortCode` (string): Bank sort code
- `customerCreditScore` (integer): Credit score (default: 700)
- `customerCreditScoreReviewDate` (string): Next review date (YYYY-MM-DD)

### accounts.json

Stores account records as a JSON object where keys are account IDs and values are account objects.

**Structure**:
```json
{
  "5000": {
    "id": "5000",
    "customerNumber": "1000",
    "accountType": "CURRENT",
    "interestRate": "0.5",
    "overdraft": "1000",
    "availableBalance": 2500.00,
    "actualBalance": 2500.00,
    "dateOpened": "2024-01-15",
    "lastStatementDate": "2024-01-15",
    "nextStatementDate": "2024-02-15",
    "sortCode": "987654"
  },
  "5001": {
    "id": "5001",
    "customerNumber": "1000",
    "accountType": "SAVING",
    "interestRate": "2.5",
    "overdraft": "0",
    "availableBalance": 10000.00,
    "actualBalance": 10000.00,
    "dateOpened": "2024-01-20",
    "lastStatementDate": "2024-01-20",
    "nextStatementDate": "2024-02-20",
    "sortCode": "987654"
  }
}
```

**Fields**:
- `id` (string): Unique account identifier (starts at 5000)
- `customerNumber` (string): Associated customer ID
- `accountType` (string): One of: MORTGAGE, ISA, LOAN, SAVING, CURRENT
- `interestRate` (string): Interest rate as string
- `overdraft` (string): Overdraft limit
- `availableBalance` (number): Available balance
- `actualBalance` (number): Actual balance
- `dateOpened` (string): Date account was opened (YYYY-MM-DD)
- `lastStatementDate` (string): Last statement date (YYYY-MM-DD)
- `nextStatementDate` (string): Next statement date (YYYY-MM-DD)
- `sortCode` (string): Bank sort code

## Business Rules

### Customers
- Customer IDs start at 1000 and increment sequentially
- Default credit score is 700
- Credit score review date is set to 1 year from creation
- Customers cannot be deleted if they have associated accounts

### Accounts
- Account IDs start at 5000 and increment sequentially
- Maximum 10 accounts per customer
- Customer must exist before creating an account
- Initial balances are set to 0.0
- Next statement date is set to 1 month from creation

## Data Initialization

When the server starts:
1. If `data/` directory doesn't exist, it's created automatically
2. If `customers.json` doesn't exist, an empty object `{}` is created
3. If `accounts.json` doesn't exist, an empty object `{}` is created

## Data Access

Data is accessed through the `utils/dataStore.js` module which provides:

```javascript
// Load data
const customers = await dataStore.loadCustomers();
const accounts = await dataStore.loadAccounts();

// Save data
await dataStore.saveCustomers(customers);
await dataStore.saveAccounts(accounts);

// Get next IDs
const nextCustomerId = await dataStore.getNextCustomerId();
const nextAccountId = await dataStore.getNextAccountId();
```

## Backup and Recovery

### Manual Backup
```bash
# Backup data files
cp -r data/ data-backup-$(date +%Y%m%d)/
```

### Restore from Backup
```bash
# Restore data files
cp -r data-backup-20240206/ data/
```

### Reset Data
```bash
# Delete all data (will be recreated on next server start)
rm -rf data/
```

## Migration to Database

When ready to migrate to a proper database:

1. **Choose a database**: SQLite, PostgreSQL, MongoDB, etc.
2. **Install database driver**: Add to `package.json`
3. **Update `utils/dataStore.js`**: Replace file operations with database queries
4. **Keep the same interface**: No changes needed in service files
5. **Migrate existing data**: Write a migration script to import JSON data

Example migration script structure:
```javascript
const fs = require('fs').promises;
const db = require('./database'); // Your DB connection

async function migrate() {
  // Read JSON files
  const customers = JSON.parse(await fs.readFile('data/customers.json'));
  const accounts = JSON.parse(await fs.readFile('data/accounts.json'));
  
  // Insert into database
  for (const customer of Object.values(customers)) {
    await db.customers.insert(customer);
  }
  
  for (const account of Object.values(accounts)) {
    await db.accounts.insert(account);
  }
}
```

## Performance Considerations

### Current Implementation
- **Pros**: Simple, no dependencies, easy to debug
- **Cons**: Entire file loaded into memory, not suitable for large datasets

### Limitations
- Not suitable for production with many users
- No concurrent write protection
- No transaction support
- Limited query capabilities

### When to Migrate
Consider migrating to a database when:
- You have more than 1000 customers
- You need concurrent access from multiple servers
- You need complex queries or reporting
- You need transaction support
- You need better performance

## Troubleshooting

### Data File Corrupted
```bash
# Check if JSON is valid
cat data/customers.json | python -m json.tool

# If corrupted, restore from backup or reset
rm data/customers.json
# Server will recreate on next start
```

### Permission Issues
```bash
# Ensure data directory is writable
chmod 755 data/
chmod 644 data/*.json
```

### Data Not Persisting
1. Check server logs for write errors
2. Verify disk space: `df -h`
3. Check file permissions
4. Ensure `data/` directory exists

## Security Notes

⚠️ **Important Security Considerations**:

1. **No Encryption**: Data is stored in plain text
2. **No Access Control**: Anyone with file system access can read/modify data
3. **No Audit Trail**: No logging of who changed what
4. **No Backup**: Manual backup required

For production use, implement:
- Database with encryption at rest
- Access control and authentication
- Audit logging
- Automated backups
- Data validation and sanitization