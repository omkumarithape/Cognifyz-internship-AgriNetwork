const AuthService = {
    tokenKey: 'agri_token',
    userKey: 'agri_user',

    token() {
        return localStorage.getItem(this.tokenKey);
    },

    user() {
        try {
            return JSON.parse(localStorage.getItem(this.userKey));
        } catch (error) {
            return null;
        }
    },

    isLoggedIn() {
        return Boolean(this.token() && this.user());
    },

    setSession(token, user) {
        localStorage.setItem(this.tokenKey, token);
        localStorage.setItem(this.userKey, JSON.stringify(user));
        this.notify();
    },

    async register(payload) {
        const cropsGrown = (payload.crops || []).map(crop => crop.name + ' (' + crop.quantity + ' qtl)').join(', ');
        const data = await Api.post('/auth/register', {
            fullName: payload.fullName,
            email: payload.email,
            mobile: payload.mobile,
            password: payload.password,
            role: payload.role,
            district: payload.district,
            businessName: payload.businessName || null,
            gstNumber: payload.gstNumber || null,
            cropsGrown: cropsGrown || null
        });

        this.setSession(data.token, data.user);
        return data.user;
    },

    async login({ email, password }) {
        const data = await Api.post('/auth/login', { email, password });
        this.setSession(data.token, data.user);
        return data.user;
    },

    logout() {
        localStorage.removeItem(this.tokenKey);
        localStorage.removeItem(this.userKey);
        this.notify();
    },

    notify() {
        document.dispatchEvent(new CustomEvent('authchange'));
    }
};
