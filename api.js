// src/api.js
const BASE_URL = "http://localhost:9091/api/v1/customer"; // Spring Boot backend URL

// Fetch all customers
export const getAllCustomers = async () => {
  const response = await fetch(`${BASE_URL}/all`);
  return response.json();
};

// Login customer
export const loginCustomer = async (email, password) => {
  const response = await fetch(`${BASE_URL}/get?email=${email}&password=${password}`);
  return response.json();
};

// Add new customer
export const addCustomer = async (customer) => {
  const response = await fetch(`${BASE_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
  return response.json();
};
