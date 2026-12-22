const OAuthCallbackView = {
    title: 'Signing In',

    template() {
        return `
            <section class="form-section container">
                <div class="form-card narrow">
                    <div class="success-panel">
                        <h2>Signing you in...</h2>
                        <p>Please wait while we complete your Google sign-in.</p>
                    </div>
                </div>
            </section>`;
    },

    async init() {
        const query = new URLSearchParams(location.hash.split('?')[1] || '');
        const token = query.get('token');

        if (!token) {
            Router.navigate('/login');
            return;
        }

        try {
            const user = await Api.request('/auth/me', { headers: { Authorization: 'Bearer ' + token } });
            AuthService.setSession(token, user);
            UI.toast('Signed in with Google.');
            Router.navigate('/listings');
        } catch (error) {
            UI.toast(error.message, 'error');
            Router.navigate('/login');
        }
    }
};

document.addEventListener('route:rendered', event => {
    const route = event.detail.route;

    if (route !== '/login' && route !== '/register') {
        return;
    }

    const form = document.querySelector('#app form');
    if (!form) {
        return;
    }

    form.insertAdjacentHTML('afterend', `
        <div class="social-divider"><span>or</span></div>
        <a class="google-btn" href="${API_ORIGIN}/oauth2/authorization/google">
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9 3.6l6.7-6.7C35.6 2.4 30.2 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.8 6.1C12.3 13.6 17.7 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-16.6z"/>
                <path fill="#FBBC05" d="M10.4 28.7c-.5-1.4-.8-2.9-.8-4.7s.3-3.2.8-4.7l-7.8-6.1C.9 16.4 0 20.1 0 24s.9 7.6 2.6 10.8l7.8-6.1z"/>
                <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-7.4-5.7c-2 1.4-4.7 2.2-7.8 2.2-6.3 0-11.7-4.1-13.6-9.8l-7.8 6.1C6.5 42.6 14.6 48 24 48z"/>
            </svg>
            Continue with Google
        </a>`);

    if (route === '/login' && location.hash.includes('error=oauth')) {
        UI.toast('Google sign-in could not be completed. Please try again.', 'error');
    }
});

Router.register('/oauth', OAuthCallbackView);
