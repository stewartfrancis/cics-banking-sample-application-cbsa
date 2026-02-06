/**
 * The CustomersController file is a very simple one, which does not need to be changed manually,
 * unless there's a case where business logic routes the request to an entity which is not
 * the service.
 * The heavy lifting of the Controller item is done in Request.js - that is where request
 * parameters are extracted and sent to the service, and where response is handled.
 */

const Controller = require('./Controller');
const service = require('../services/CustomersService');
const createCustomer = async (request, response) => {
  await Controller.handleRequest(request, response, service.createCustomer);
};

const deleteCustomer = async (request, response) => {
  await Controller.handleRequest(request, response, service.deleteCustomer);
};

const getCustomerByNumber = async (request, response) => {
  await Controller.handleRequest(request, response, service.getCustomerByNumber);
};

const searchCustomersByName = async (request, response) => {
  await Controller.handleRequest(request, response, service.searchCustomersByName);
};

const updateCustomer = async (request, response) => {
  await Controller.handleRequest(request, response, service.updateCustomer);
};


module.exports = {
  createCustomer,
  deleteCustomer,
  getCustomerByNumber,
  searchCustomersByName,
  updateCustomer,
};
