/* eslint-disable no-unused-vars */
const Service = require('./Service');
const dataStore = require('../utils/dataStore');

/**
* Create a new customer
* Creates a new customer profile in the banking system
*
* customerCreateRequest CustomerCreateRequest 
* returns Customer
* */
const createCustomer = (params) => new Promise(
  async (resolve, reject) => {
    try {
      // Extract request body - it comes as params.body
      const customerCreateRequest = params.body || params.customerCreateRequest || params;
      
      // Load existing customers
      const customers = await dataStore.loadCustomers();
      
      // Generate new customer ID
      const customerId = (await dataStore.getNextCustomerId()).toString();
      
      // Calculate credit score review date (1 year from now)
      const reviewDate = new Date();
      reviewDate.setFullYear(reviewDate.getFullYear() + 1);
      
      // Create customer object
      const customer = {
        id: customerId,
        customerName: customerCreateRequest.customerName,
        customerAddress: customerCreateRequest.customerAddress,
        dateOfBirth: customerCreateRequest.dateOfBirth,
        sortCode: customerCreateRequest.sortCode,
        customerCreditScore: 700, // Default credit score
        customerCreditScoreReviewDate: reviewDate.toISOString().split('T')[0],
      };
      
      // Save customer
      customers[customerId] = customer;
      await dataStore.saveCustomers(customers);
      
      resolve(Service.successResponse(customer, 201));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 400,
      ));
    }
  },
);

/**
* Delete customer
* Deletes a customer from the system. Note: Customer must have no associated accounts before deletion. 
*
* customerNumber String Unique customer identifier
* returns deleteCustomer_200_response
* */
const deleteCustomer = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const customerNumber = params.customerNumber;
      
      // Load customers and accounts
      const customers = await dataStore.loadCustomers();
      const accounts = await dataStore.loadAccounts();
      
      // Check if customer exists
      if (!customers[customerNumber]) {
        return reject(Service.rejectResponse(
          'Customer not found',
          404,
        ));
      }
      
      // Check if customer has any accounts
      const customerAccounts = Object.values(accounts).filter(
        account => account.customerNumber === customerNumber
      );
      
      if (customerAccounts.length > 0) {
        return reject(Service.rejectResponse(
          'Customer has associated accounts and cannot be deleted',
          400,
        ));
      }
      
      // Delete customer
      delete customers[customerNumber];
      await dataStore.saveCustomers(customers);
      
      resolve(Service.successResponse({
        message: 'Customer deleted successfully',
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
* Get customer by number
* Retrieves a specific customer by their customer number
*
* customerNumber String Unique customer identifier
* returns Customer
* */
const getCustomerByNumber = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const customerNumber = params.customerNumber;
      const customers = await dataStore.loadCustomers();
      const customer = customers[customerNumber];
      
      if (!customer) {
        return reject(Service.rejectResponse(
          'Customer not found',
          404,
        ));
      }
      
      resolve(Service.successResponse(customer, 200));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 500,
      ));
    }
  },
);

/**
* Search customers by name
* Searches for customers by name (case sensitive). Returns up to 10 results. Note: This operation is slower as it's designed to drive Java workload. 
*
* name String Customer name to search for (case sensitive)
* limit Integer Maximum number of results to return (optional)
* returns CustomerSearchResponse
* */
const searchCustomersByName = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const name = params.name;
      const limit = params.limit;
      const customers = await dataStore.loadCustomers();
      const maxLimit = limit || 10;
      
      // Search for customers by name (case sensitive)
      const matchingCustomers = Object.values(customers)
        .filter(customer => customer.customerName.includes(name))
        .slice(0, maxLimit);
      
      if (matchingCustomers.length === 0) {
        return reject(Service.rejectResponse(
          'No customers found',
          404,
        ));
      }
      
      resolve(Service.successResponse({
        customers: matchingCustomers,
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
* Update customer
* Updates an existing customer's information
*
* customerNumber String Unique customer identifier
* customerUpdateRequest CustomerUpdateRequest 
* returns Customer
* */
const updateCustomer = (params) => new Promise(
  async (resolve, reject) => {
    try {
      const customerNumber = params.customerNumber;
      const customerUpdateRequest = params.body || params.customerUpdateRequest || params;
      
      const customers = await dataStore.loadCustomers();
      const customer = customers[customerNumber];
      
      if (!customer) {
        return reject(Service.rejectResponse(
          'Customer not found',
          404,
        ));
      }
      
      // Update customer fields
      customer.customerName = customerUpdateRequest.customerName;
      customer.customerAddress = customerUpdateRequest.customerAddress;
      customer.dateOfBirth = customerUpdateRequest.dateOfBirth;
      customer.sortCode = customerUpdateRequest.sortCode;
      customer.customerCreditScore = customerUpdateRequest.creditScore;
      
      // Save updated customer
      customers[customerNumber] = customer;
      await dataStore.saveCustomers(customers);
      
      resolve(Service.successResponse(customer, 200));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 400,
      ));
    }
  },
);

module.exports = {
  createCustomer,
  deleteCustomer,
  getCustomerByNumber,
  searchCustomersByName,
  updateCustomer,
};

// Made with Bob
