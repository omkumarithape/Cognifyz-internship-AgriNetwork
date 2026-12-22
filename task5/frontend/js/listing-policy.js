const ListingPolicy = {
    canCreate() {
        const user = AuthService.user();
        return Boolean(user) && (user.role === 'FARMER' || user.role === 'ADMIN');
    },

    canManage(listing) {
        const user = AuthService.user();
        return Boolean(user) && (user.role === 'ADMIN' || user.id === listing.ownerId);
    }
};

ListingsView.guard = () => (AuthService.isLoggedIn() ? null : '/login');
