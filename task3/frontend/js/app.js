(function () {
    const nav = document.getElementById('mainNav');
    const toggle = document.getElementById('menuToggle');
    const navAuth = document.getElementById('navAuth');

    function closeMenu() {
        nav.classList.remove('menu-open');
        toggle.setAttribute('aria-expanded', 'false');
    }

    function renderAuthNav() {
        const user = AuthService.user();

        if (user) {
            const firstName = UI.escape(user.fullName.split(' ')[0]);
            navAuth.innerHTML = `
                <span class="user-chip">Hi, ${firstName}</span>
                <a href="javascript:void(0);" class="auth-btn login-btn" id="logoutBtn">Log Out</a>`;
        } else {
            navAuth.innerHTML = `
                <a href="#/login" class="auth-btn login-btn">Log In</a>
                <a href="#/register" class="auth-btn signup-btn">Sign Up</a>`;
        }
    }

    toggle.addEventListener('click', () => {
        const open = nav.classList.toggle('menu-open');
        toggle.setAttribute('aria-expanded', String(open));
    });

    navAuth.addEventListener('click', event => {
        if (event.target.id === 'logoutBtn') {
            AuthService.logout();
            UI.toast('You have been logged out.');
            Router.navigate('/');
        }
    });

    document.addEventListener('authchange', renderAuthNav);
    document.addEventListener('route:rendered', closeMenu);

    renderAuthNav();
    Router.start();
})();
