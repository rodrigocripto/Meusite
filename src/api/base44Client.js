import { createClient } from '@base44/sdk';
// import { getAccessToken } from '@base44/sdk/utils/auth-utils';

// Create a client with authentication required
export const base44 = createClient({
  appId: "694ef32b4b63ebef73cd51c8", 
  requiresAuth: true // Ensure authentication is required for all operations
});
