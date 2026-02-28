import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// User Authentication
export const userRegister = (userData) => {
  return api.post('/userRegister', userData);
};

export const userLogin = (credentials) => {
  return api.post('/userLogin', credentials);
};

export const getUserData = (token) => {
  return api.post('/getUserData', { auth: token });
};

export const logoutUser = (token) => {
  return api.post('/logoutUser', { auth: token });
};

// Cart Operations
export const addToCart = (userId, product) => {
  return api.put('/addtoCart', { uid: userId, product });
};

export const removeFromCart = (userId, productId) => {
  return api.put('/removefromCart', { uid: userId, cid: productId });
};

// Orders
export const placeOrder = (userId, order) => {
  return api.put('/userOrders', { uid: userId, order });
};

export const deleteOrder = (userId, orderId) => {
  return api.put('/deleteOrder', { uid: userId, oid: orderId });
};

// Products
export const getAllProducts = () => {
  return api.get('/getAllProducts');
};

export const addComment = (commentData) => {
  return api.post('/addComments', commentData);
};

export const addRating = (ratingData) => {
  return api.post('/addRating', ratingData);
};

// Admin Authentication
export const adminRegister = (adminData) => {
  return api.post('/adminRegister', adminData);
};

export const adminLogin = (credentials) => {
  return api.post('/adminLogin', credentials);
};

export const getAdminData = (token) => {
  return api.post('/getAdminData', { auth: token });
};

// Admin Product Management
export const addProduct = (productData) => {
  return api.post('/addProduct', productData);
};

export default api;
