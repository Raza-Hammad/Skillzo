/**
 * Safely retrieves the current user object from localStorage.
 * Returns null if not found or if parsing fails.
 */
const getCurrentUser = () => {
  try {
    const user = localStorage.getItem("currentUser");
    return user ? JSON.parse(user) : null;
  } catch (e) {
    console.error("Failed to parse currentUser from localStorage.", e);
    return null;
  }
};

export default getCurrentUser;
