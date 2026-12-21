const AuthService = {
    usersKey: 'agri_users',
    sessionKey: 'agri_session',

    readUsers() {
        try {
            return JSON.parse(localStorage.getItem(this.usersKey)) || [];
        } catch (error) {
            return [];
        }
    },

    async register(payload) {
        const users = this.readUsers();
        const email = payload.email.toLowerCase();

        if (users.some(user => user.email === email)) {
            throw new Error('An account with this email already exists.');
        }

        const { password, confirmPassword, ...profile } = payload;
        const user = { ...profile, email };
        users.push(user);
        localStorage.setItem(this.usersKey, JSON.stringify(users));
        return user;
    },

    async login({ email }) {
        const user = this.readUsers().find(item => item.email === email.toLowerCase());

        if (!user) {
            throw new Error('No account found for this email. Please register first.');
        }

        sessionStorage.setItem(this.sessionKey, JSON.stringify(user));
        this.notify();
        return user;
    },

    logout() {
        sessionStorage.removeItem(this.sessionKey);
        this.notify();
    },

    user() {
        try {
            return JSON.parse(sessionStorage.getItem(this.sessionKey));
        } catch (error) {
            return null;
        }
    },

    isLoggedIn() {
        return this.user() !== null;
    },

    notify() {
        document.dispatchEvent(new CustomEvent('authchange'));
    }
};
