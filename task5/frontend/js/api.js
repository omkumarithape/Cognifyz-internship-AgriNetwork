const Api = {
    async request(path, options = {}) {
        const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
        const token = AuthService.token();

        if (token && !headers.Authorization) {
            headers.Authorization = 'Bearer ' + token;
        }

        let response;

        try {
            response = await fetch(API_BASE + path, { ...options, headers });
        } catch (error) {
            throw new Error('Cannot reach the AgriNetwork server. Make sure the backend is running on port 8080.');
        }

        if (response.status === 204) {
            return null;
        }

        const body = await response.json().catch(() => null);

        if (!response.ok) {
            if (response.status === 401 && AuthService.isLoggedIn()) {
                AuthService.logout();
                Router.navigate('/login');
            }

            const defaults = {
                401: 'Please log in to continue.',
                403: 'You do not have permission to perform this action.'
            };
            const detail = body && body.details ? Object.values(body.details)[0] : null;
            const failure = new Error(detail || (body && body.message) || defaults[response.status] || 'Request failed with status ' + response.status + '.');
            failure.status = response.status;
            throw failure;
        }

        return body;
    },

    get(path) {
        return Api.request(path);
    },

    post(path, data) {
        return Api.request(path, { method: 'POST', body: JSON.stringify(data) });
    },

    put(path, data) {
        return Api.request(path, { method: 'PUT', body: JSON.stringify(data) });
    },

    remove(path) {
        return Api.request(path, { method: 'DELETE' });
    }
};
