(function () {
  'use strict';

  const LOGGED_IN_KEY = 'loggedInUser';
  const USER_PREFIX = 'user_';

  function getStoredUser() {
    try {
      const username = localStorage.getItem(LOGGED_IN_KEY);
      return typeof username === 'string' && username.trim() ? username.trim() : null;
    } catch (error) {
      return null;
    }
  }

  function isAuthenticated() {
    const username = getStoredUser();
    if (!username) return false;

    try {
      return localStorage.getItem(USER_PREFIX + username) !== null;
    } catch (error) {
      return false;
    }
  }

  function requireAuthentication() {
    if (isAuthenticated()) return true;

    try {
      localStorage.removeItem(LOGGED_IN_KEY);
    } catch (error) {
      // The signup redirect still works when storage is unavailable.
    }

    window.location.replace('signup.html');
    return false;
  }

  function logout() {
    try {
      localStorage.removeItem(LOGGED_IN_KEY);
    } catch (error) {
      // Continue to signup even if storage is unavailable.
    }
    window.location.replace('signup.html');
  }

  window.ClubAuth = {
    getStoredUser,
    isAuthenticated,
    requireAuthentication,
    logout
  };

  window.addEventListener('pageshow', () => {
    const page = window.location.pathname.split('/').pop() || 'index.html';

    if (page === 'signup.html') {
      if (isAuthenticated()) {
        window.location.replace('index.html');
      }
    } else if (page === 'index.html' || page === 'admin.html' || page === 'student.html') {
      requireAuthentication();
    }
  });
})();
