/* eslint-disable no-unused-vars */
const Service = require('./Service');
const dataStore = require('../utils/dataStore');

/**
* Create a new account
* Creates a new account for a customer
*
* accountCreateRequest AccountCreateRequest 
* returns Account
* */
const createAccount = (params) => new Promise(
  async (resolve, reject) => {
    try {
      // Extract request body - it comes as params.body
      const accountCreateRequest = params.body || params.accountCreateRequest || params;
      
      // Load existing data
      const customers = await dataStore.loadCustomers();
      const accounts = await dataStore.loadAccounts();
      
      // Verify customer exists
      const customerNumber = accountCreateRequest.customerNumber;
      if (!customers[customerNumber]) {
        return reject(Service.rejectResponse(
          'Customer not found',
          404,
        ));
      }
      
      // Check if customer has reached maximum accounts (10)
      const customerAccounts = Object.values(accounts).filter(
        account => account.customerNumber === customerNumber
      );
      
      if (customerAccounts.length >= 10) {
        return reject(Service.rejectResponse(
          'Customer has reached maximum number of accounts (10)',
          400,
        ));
      }
      
      // Generate new account ID
      const accountId = (await dataStore.getNextAccountId()).toString();
      
      // Calculate next statement date (1 month from now)
      const nextStatementDate = new Date();
      nextStatementDate.setMonth(nextStatementDate.getMonth() + 1);
      
      // Create account object
      const account = {
        id: accountId,
        customerNumber: accountCreateRequest.customerNumber,
        accountType: accountCreateRequest.accountType,
        interestRate: accountCreateRequest.interestRate,
        overdraft: accountCreateRequest.overdraft,
        availableBalance: 0.0,
        actualBalance: 0.0,
        dateOpened: accountCreateRequest.dateOpened,
        lastStatementDate: accountCreateRequest.dateOpened,
        nextStatementDate: nextStatementDate.toISOString().split('T')[0],
        sortCode: accountCreateRequest.sortCode,
      };
      
      // Save account
      accounts[accountId] = account;
      await dataStore.saveAccounts(accounts);
      
      resolve(Service.successResponse(account, 201));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 400,
      ));
    }
  },
);

/**
* Delete account
* Deletes an account from the system
*
* accountNumber String Unique account identifier
* returns deleteAccount_200_response
* */
const deleteAccount = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const accountNumber = params.accountNumber;
      const accounts = await dataStore.loadAccounts();
      
      // Check if account exists
      if (!accounts[accountNumber]) {
        return reject(Service.rejectResponse(
          'Account not found',
          404,
        ));
      }
      
      // Delete account
      delete accounts[accountNumber];
      await dataStore.saveAccounts(accounts);
      
      resolve(Service.successResponse({
        message: 'Account deleted successfully',
      }, 200));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 500,
      ));
    }
  },
);

/**
* Get account by number
* Retrieves a specific account by its account number
*
* accountNumber String Unique account identifier
* returns Account
* */
const getAccountByNumber = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const accountNumber = params.accountNumber;
      const accounts = await dataStore.loadAccounts();
      const account = accounts[accountNumber];
      
      if (!account) {
        return reject(Service.rejectResponse(
          'Account not found',
          404,
        ));
      }
      
      resolve(Service.successResponse(account, 200));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 500,
      ));
    }
  },
);

/**
* Get accounts by customer number
* Retrieves all accounts belonging to a specific customer
*
* customerNumber String Customer number to retrieve accounts for
* returns AccountListResponse
* */
const getAccountsByCustomerNumber = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const customerNumber = params.customerNumber;
      const customers = await dataStore.loadCustomers();
      const accounts = await dataStore.loadAccounts();
      
      // Verify customer exists
      if (!customers[customerNumber]) {
        return reject(Service.rejectResponse(
          'Customer not found',
          404,
        ));
      }
      
      // Get all accounts for this customer
      const customerAccounts = Object.values(accounts).filter(
        account => account.customerNumber === customerNumber
      );
      
      resolve(Service.successResponse({
        accounts: customerAccounts,
        numberOfAccounts: customerAccounts.length,
      }, 200));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 500,
      ));
    }
  },
);

/**
* Update account
* Updates an existing account's information
*
* accountNumber String Unique account identifier
* accountUpdateRequest AccountUpdateRequest 
* returns Account
* */
const updateAccount = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const accountNumber = params.accountNumber;
      const accountUpdateRequest = params.body || params.accountUpdateRequest || params;
      
      const accounts = await dataStore.loadAccounts();
      const account = accounts[accountNumber];
      
      if (!account) {
        return reject(Service.rejectResponse(
          'Account not found',
          404,
        ));
      }
      
      // Update account fields
      account.interestRate = accountUpdateRequest.interestRate;
      account.lastStatementDate = accountUpdateRequest.lastStatementDate;
      account.nextStatementDate = accountUpdateRequest.nextStatementDate;
      account.dateOpened = accountUpdateRequest.dateOpened;
      account.actualBalance = accountUpdateRequest.actualBalance;
      account.overdraft = accountUpdateRequest.overdraft;
      account.accountType = accountUpdateRequest.accountType;
      account.availableBalance = accountUpdateRequest.availableBalance;
      
      // Save updated account
      accounts[accountNumber] = account;
      await dataStore.saveAccounts(accounts);
      
      resolve(Service.successResponse(account, 200));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 400,
      ));
    }
  },
);

module.exports = {
  createAccount,
  deleteAccount,
  getAccountByNumber,
  getAccountsByCustomerNumber,
  updateAccount,
};

// Made with Bob
