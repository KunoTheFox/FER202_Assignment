/* ============================================
   productService.js - API Service Layer
   - All HTTP requests to the JSON Server go here
   - Components import these functions instead of
     writing fetch() directly
   ============================================ */

// The base URL for the JSON Server backend
const API_URL = 'http://localhost:9999/products';

/* ----------------------------------------
   Get all bakery products
   - Method: GET
   - Returns: array of product objects
   ---------------------------------------- */
async function getProducts() {
  // Send the GET request
  const response = await fetch(API_URL);

  // If the server returned an error status, throw an Error
  if (!response.ok) {
    throw new Error('Failed to fetch products. Please try again.');
  }

  // Convert the response body to a JavaScript array
  const data = await response.json();

  return data;
}

/* ----------------------------------------
   Get a single bakery product by its ID
   - Method: GET
   - Param: id - the product's unique ID
   - Returns: a single product object
   ---------------------------------------- */
async function getProductById(id) {
  // Send the GET request with the id appended to the URL
  const response = await fetch(`${API_URL}/${id}`);

  // If the server returned an error status (e.g., 404), throw an Error
  if (!response.ok) {
    throw new Error(`Product with ID "${id}" was not found.`);
  }

  // Convert the response body to a JavaScript object
  const data = await response.json();

  return data;
}

/* ----------------------------------------
   Create a new bakery product
   - Method: POST
   - Param: product - the new product object
   - Returns: the created product object (with new id)
   ---------------------------------------- */
async function createProduct(product) {
  // Send the POST request with the product data as JSON
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product),
  });

  // If the server returned an error status, throw an Error
  if (!response.ok) {
    throw new Error('Failed to create product. Please try again.');
  }

  // Convert the response body to get the newly created product
  const data = await response.json();

  return data;
}

/* ----------------------------------------
   Update an existing bakery product
   - Method: PUT
   - Param: id - the product's unique ID
   - Param: product - the updated product data
   - Returns: the updated product object
   ---------------------------------------- */
async function updateProduct(id, product) {
  // Send the PUT request with the full updated product data
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(product),
  });

  // If the server returned an error status, throw an Error
  if (!response.ok) {
    throw new Error('Failed to update product. Please try again.');
  }

  // Convert the response body to get the updated product
  const data = await response.json();

  return data;
}

/* ----------------------------------------
   Delete a bakery product by its ID
   - Method: DELETE
   - Param: id - the product's unique ID
   - Returns: nothing (empty response)
   ---------------------------------------- */
async function deleteProduct(id) {
  // Send the DELETE request
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  // If the server returned an error status, throw an Error
  if (!response.ok) {
    throw new Error('Failed to delete product. Please try again.');
  }

  // DELETE returns an empty body, so we just return true for success
  return true;
}

/* ----------------------------------------
   LOGIN: Simple check against users in db
   - Method: GET users
   - Returns: the matched user
   ---------------------------------------- */
async function loginUser(email, password) {
  // The base URL for users
  const USER_API_URL = 'http://localhost:9999/users';
  
  const response = await fetch(USER_API_URL);
  if (!response.ok) {
    throw new Error('Failed to fetch users for login.');
  }
  
  const users = await response.json();
  
  // Find a user that matches both email and password
  const user = users.find(u => u.email === email && u.password === password);
  
  if (!user) {
    throw new Error('Invalid email or password.');
  }
  
  return user;
}

// Export all service functions so pages can import them
export {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  loginUser,
};
