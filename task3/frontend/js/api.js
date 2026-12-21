const Api = {
    async request(path, options = {}) {
        let response;

        try {
            response = await fetch(API_BASE + path, {
                ...options,
                headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
            });
        } catch (error) {
            throw new Error('Cannot reach the AgriNetwork server. Make sure the backend is running on port 8080.');
        }

        if (response.status === 204) {
            return null;
        }

        const body = await response.json().catch(() => null);

        if (!response.ok) {
            const detail = body && body.details ? Object.values(body.details)[0] : null;
            const failure = new Error(detail || (body && body.message) || 'Request failed with status ' + response.status + '.');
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
