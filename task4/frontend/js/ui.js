const UI = {
    escape(value) {
        const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
        return String(value ?? '').replace(/[&<>"']/g, character => entities[character]);
    },

    cropKey(name) {
        return name.split(' (')[0];
    },

    formatPrice(value) {
        return 'Rs. ' + Number(value).toLocaleString('en-IN') + ' / Quintal';
    },

    options(list, placeholder) {
        const items = list.map(item => `<option value="${this.escape(item)}">${this.escape(item)}</option>`);
        return `<option value="">${placeholder}</option>` + items.join('');
    },

    toast(message, type = 'success') {
        const stack = document.getElementById('toastStack');
        const item = document.createElement('div');
        item.className = 'toast-item toast-' + type;
        item.textContent = message;
        stack.appendChild(item);
        setTimeout(() => item.classList.add('hide'), 3200);
        setTimeout(() => item.remove(), 3700);
    }
};
