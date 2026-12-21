const Router = (() => {
    const routes = {};

    function currentPath() {
        return (location.hash.replace(/^#/, '') || '/').split('?')[0];
    }

    function register(route, view) {
        routes[route] = view;
    }

    function navigate(route) {
        if (currentPath() === route) {
            render();
        } else {
            location.hash = route;
        }
    }

    function render() {
        const route = currentPath();
        const view = routes[route] || routes['/404'];

        if (view.guard) {
            const redirect = view.guard();
            if (redirect) {
                navigate(redirect);
                return;
            }
        }

        const outlet = document.getElementById('app');
        outlet.innerHTML = view.template();
        document.title = view.title + ' | AgriNetwork';

        document.querySelectorAll('[data-route]').forEach(link => {
            link.classList.toggle('active', link.dataset.route === route);
        });

        window.scrollTo(0, 0);

        if (view.init) {
            view.init(outlet);
        }

        document.dispatchEvent(new CustomEvent('route:rendered', { detail: { route } }));
    }

    function start() {
        window.addEventListener('hashchange', render);
        render();
    }

    return { register, navigate, render, start };
})();
