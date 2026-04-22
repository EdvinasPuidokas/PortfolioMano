export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const getToken = () => {
  return localStorage.getItem("token");
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

export const hasRole = (role) => {
  const user = getUser();
  if (!user) return false;

  const roles = {
    guest: 0,
    user: 1,
    moderator: 2,
    admin: 3,
  };

  return roles[user.role] >= roles[role];
};