/*
 *
 *    Copyright IBM Corp. 2023
 *
 */

import { config } from '../config.js';

/**
 * API Service Layer - Handles all HTTP requests using native fetch()
 */
class APIService {
    constructor() {
        this.customerUrl = config.api.customerUrl;
        this.accountUrl = config.api.accountUrl;
    }

    /**
     * Generic fetch wrapper with error handling
     */
    async request(url, options = {}) {
        try {
            const response = await fetch(url, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers
                },
                ...options
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Customer API Methods
    
    /**
     * Create a new customer
     */
    async createCustomer(customerData) {
        return this.request(this.customerUrl, {
            method: 'POST',
            body: JSON.stringify(customerData)
        });
    }

    /**
     * Get customer by ID
     */
    async getCustomer(customerId) {
        return this.request(`${this.customerUrl}/${customerId}`);
    }

    /**
     * Get all customers
     */
    async getAllCustomers() {
        return this.request(this.customerUrl);
    }

    /**
     * Update customer
     */
    async updateCustomer(customerId, customerData) {
        return this.request(`${this.customerUrl}/${customerId}`, {
            method: 'PUT',
            body: JSON.stringify(customerData)
        });
    }

    /**
     * Delete customer
     */
    async deleteCustomer(customerId) {
        return this.request(`${this.customerUrl}/${customerId}`, {
            method: 'DELETE'
        });
    }

    // Account API Methods
    
    /**
     * Create a new account
     */
    async createAccount(accountData) {
        return this.request(this.accountUrl, {
            method: 'POST',
            body: JSON.stringify(accountData)
        });
    }

    /**
     * Get account by ID
     */
    async getAccount(accountId) {
        return this.request(`${this.accountUrl}/${accountId}`);
    }

    /**
     * Get all accounts
     */
    async getAllAccounts() {
        return this.request(this.accountUrl);
    }

    /**
     * Get accounts by customer ID
     */
    async getAccountsByCustomer(customerId) {
        return this.request(`${this.accountUrl}?customerNumber=${customerId}`);
    }

    /**
     * Update account
     */
    async updateAccount(accountId, accountData) {
        return this.request(`${this.accountUrl}/${accountId}`, {
            method: 'PUT',
            body: JSON.stringify(accountData)
        });
    }

    /**
     * Delete account
     */
    async deleteAccount(accountId) {
        return this.request(`${this.accountUrl}/${accountId}`, {
            method: 'DELETE'
        });
    }
}

// Create singleton instance
const api = new APIService();

// Export for use in other modules
export default api;

// Made with Bob
