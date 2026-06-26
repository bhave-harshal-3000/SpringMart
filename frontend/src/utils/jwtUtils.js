// Decode JWT payload and extract username
// JWT format: header.payload.signature
export const extractUsernameFromToken = (token) => {
  if (!token) return null;
  
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    // Decode base64url payload
    const payload = JSON.parse(atob(parts[1]));
    return payload.sub; // 'sub' contains username in JwtService
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};
