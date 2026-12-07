import decode from 'jwt-decode';

const TOKEN_KEY = 'id_token';

class AuthService {
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }

  getProfile() {
    const token = this.getToken();
    if (!token) return null;
    try {
      return decode(token);
    } catch {
      return null;
    }
  }

  isTokenExpired(token) {
    try {
      return decode(token).exp < Date.now() / 1000;
    } catch {
      return true;
    }
  }

  loggedIn() {
    const token = this.getToken();
    return Boolean(token) && !this.isTokenExpired(token);
  }

  login(token) {
    localStorage.setItem(TOKEN_KEY, token);
    window.location.assign('/');
  }

  logout() {
    localStorage.removeItem(TOKEN_KEY);
    window.location.assign('/');
  }
}

export default new AuthService();
