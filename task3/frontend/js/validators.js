const Validators = {
    required(value) {
        return String(value).trim() !== '';
    },

    fullName(value) {
        return /^[A-Za-z][A-Za-z .'-]{2,59}$/.test(value.trim());
    },

    email(value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
    },

    mobile(value) {
        return /^[6-9]\d{9}$/.test(value.trim());
    },

    gst(value) {
        const gst = value.trim().toUpperCase();
        return gst === '' || /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(gst);
    },

    wholeNumber(value, min, max) {
        const number = Number(value);
        return value !== '' && Number.isInteger(number) && number >= min && number <= max;
    },

    passwordChecks(value) {
        return {
            length: value.length >= 8,
            upper: /[A-Z]/.test(value),
            lower: /[a-z]/.test(value),
            number: /\d/.test(value),
            special: /[^A-Za-z0-9]/.test(value)
        };
    },

    passwordValid(value) {
        return Object.values(Validators.passwordChecks(value)).every(Boolean);
    },

    passwordLevel(value) {
        if (!value) {
            return 0;
        }

        const passed = Object.values(Validators.passwordChecks(value)).filter(Boolean).length;
        const score = passed + (value.length >= 12 ? 1 : 0);

        if (score <= 2) {
            return 1;
        }
        if (score === 3) {
            return 2;
        }
        if (score === 4) {
            return 3;
        }
        return 4;
    }
};

const FormKit = {
    showError(form, name, message) {
        const target = form.querySelector(`[data-error="${name}"]`);
        const input = form.elements[name];

        if (target) {
            target.textContent = message;
        }
        if (input && input.classList) {
            input.classList.toggle('invalid', Boolean(message));
        }
    },

    bindPasswordToggles(form) {
        form.querySelectorAll('[data-toggle-password]').forEach(button => {
            button.addEventListener('click', () => {
                const input = form.elements[button.dataset.togglePassword];
                const reveal = input.type === 'password';
                input.type = reveal ? 'text' : 'password';
                button.textContent = reveal ? 'Hide' : 'Show';
            });
        });
    },

    textField({ id, name, label, type = 'text', placeholder = '', autocomplete = 'off' }) {
        return `
            <div class="form-field">
                <label for="${id}">${label}</label>
                <input type="${type}" id="${id}" name="${name}" autocomplete="${autocomplete}" placeholder="${placeholder}">
                <small class="form-error" data-error="${name}"></small>
            </div>`;
    },

    passwordField({ id, name, label, placeholder, autocomplete, extra = '' }) {
        return `
            <div class="form-field">
                <label for="${id}">${label}</label>
                <div class="input-wrap">
                    <input type="password" id="${id}" name="${name}" autocomplete="${autocomplete}" placeholder="${placeholder}">
                    <button type="button" class="toggle-pass" data-toggle-password="${name}">Show</button>
                </div>
                <small class="form-error" data-error="${name}"></small>
                ${extra}
            </div>`;
    }
};
