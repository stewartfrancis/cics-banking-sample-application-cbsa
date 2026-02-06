/* eslint-disable no-unused-vars */
const Service = require('./Service');

/**
* Create a new customer
* Creates a new customer profile in the banking system
*
* customerCreateRequest CustomerCreateRequest 
* returns Customer
* */
const createCustomer = ({ customerCreateRequest }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        customerCreateRequest,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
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
const deleteCustomer = ({ customerNumber }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        customerNumber,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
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
const getCustomerByNumber = ({ customerNumber }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        customerNumber,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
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
const searchCustomersByName = ({ name, limit }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        name,
        limit,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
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
const updateCustomer = ({ customerNumber, customerUpdateRequest }) => new Promise(
  async (resolve, reject) => {
    try {
      resolve(Service.successResponse({
        customerNumber,
        customerUpdateRequest,
      }));
    } catch (e) {
      reject(Service.rejectResponse(
        e.message || 'Invalid input',
        e.status || 405,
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
