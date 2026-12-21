const PASSWORD_LEVELS = ['', 'Weak', 'Fair', 'Good', 'Strong'];

const RegisterView = {
    title: 'Create Account',

    template() {
        return `
            <section class="form-section container">
                <div class="form-card" id="registerCard">
                    <h2 class="section-title">Create Your AgriNetwork Account</h2>
                    <p class="section-subtitle">Join as a farmer to list produce or as a buyer to source directly.</p>

                    <form id="registerForm" novalidate>
                        <div class="role-switch">
                            <label class="role-option"><input type="radio" name="role" value="FARMER" checked><span>I am a Farmer</span></label>
                            <label class="role-option"><input type="radio" name="role" value="BUYER"><span>I am a Buyer</span></label>
                        </div>

                        <div class="form-grid">
                            ${FormKit.textField({ id: 'regName', name: 'fullName', label: 'Full Name', autocomplete: 'name', placeholder: 'e.g., Ramesh Patil' })}
                            ${FormKit.textField({ id: 'regEmail', name: 'email', label: 'Email Address', type: 'email', autocomplete: 'email', placeholder: 'you@example.com' })}
                            ${FormKit.textField({ id: 'regMobile', name: 'mobile', label: 'Mobile Number', type: 'tel', autocomplete: 'tel', placeholder: '10-digit mobile number' })}

                            <div class="form-field">
                                <label for="regDistrict">District</label>
                                <select id="regDistrict" name="district">${UI.options(DISTRICTS, 'Select your district')}</select>
                                <small class="form-error" data-error="district"></small>
                            </div>

                            <div class="form-field full" id="farmerFields">
                                <label>Crops You Grow</label>
                                <div id="cropRows"></div>
                                <small class="form-error" data-error="crops"></small>
                                <div><button type="button" class="ghost-btn" id="addCrop">+ Add another crop</button></div>
                            </div>

                            <div class="form-field" id="buyerBusiness" hidden>
                                <label for="regBusiness">Business / Firm Name</label>
                                <input type="text" id="regBusiness" name="businessName" placeholder="e.g., Shree Agro Traders">
                                <small class="form-error" data-error="businessName"></small>
                            </div>

                            <div class="form-field" id="buyerGst" hidden>
                                <label for="regGst">GST Number (optional)</label>
                                <input type="text" id="regGst" name="gstNumber" maxlength="15" placeholder="15-character GSTIN">
                                <small class="form-error" data-error="gstNumber"></small>
                            </div>

                            ${FormKit.passwordField({
                                id: 'regPassword',
                                name: 'password',
                                label: 'Password',
                                placeholder: 'Create a strong password',
                                autocomplete: 'new-password',
                                extra: `
                                    <div class="strength-track"><div class="strength-bar" id="strengthBar" data-level="0"></div></div>
                                    <small class="strength-label" id="strengthLabel"></small>
                                    <ul class="rule-list" id="passwordRules">
                                        <li data-rule="length">At least 8 characters</li>
                                        <li data-rule="upper">One uppercase letter</li>
                                        <li data-rule="lower">One lowercase letter</li>
                                        <li data-rule="number">One number</li>
                                        <li data-rule="special">One special character</li>
                                    </ul>`
                            })}

                            ${FormKit.passwordField({
                                id: 'regConfirm',
                                name: 'confirmPassword',
                                label: 'Confirm Password',
                                placeholder: 'Re-enter your password',
                                autocomplete: 'new-password'
                            })}

                            <div class="form-field full">
                                <label class="check-label">
                                    <input type="checkbox" name="terms" id="regTerms">
                                    <span>I agree to the AgriNetwork terms and fair-trade policy.</span>
                                </label>
                                <small class="form-error" data-error="terms"></small>
                            </div>
                        </div>

                        <button type="submit" class="form-submit" id="registerSubmit">Create Account</button>
                    </form>

                    <p class="form-note">Already registered? <a href="#/login">Log in</a></p>
                </div>
            </section>`;
    },

    init(el) {
        const form = el.querySelector('#registerForm');
        const cropRows = el.querySelector('#cropRows');
        const addCrop = el.querySelector('#addCrop');
        const farmerFields = el.querySelector('#farmerFields');
        const buyerBusiness = el.querySelector('#buyerBusiness');
        const buyerGst = el.querySelector('#buyerGst');
        const strengthBar = el.querySelector('#strengthBar');
        const strengthLabel = el.querySelector('#strengthLabel');
        const ruleItems = el.querySelectorAll('#passwordRules li');
        const submit = el.querySelector('#registerSubmit');

        const role = () => form.elements.role.value;

        FormKit.bindPasswordToggles(form);

        const rules = {
            fullName: { test: value => Validators.fullName(value), message: 'Enter your full name using letters only (3-60 characters).' },
            email: { test: value => Validators.email(value), message: 'Enter a valid email address.' },
            mobile: { test: value => Validators.mobile(value), message: 'Enter a valid 10-digit mobile number starting with 6-9.' },
            district: { test: value => Validators.required(value), message: 'Select your district.' },
            businessName: {
                test: value => value.trim().length >= 3,
                message: 'Enter your business or firm name.',
                when: () => role() === 'BUYER'
            },
            gstNumber: {
                test: value => Validators.gst(value),
                message: 'Enter a valid 15-character GST number or leave it blank.',
                when: () => role() === 'BUYER'
            },
            password: { test: value => Validators.passwordValid(value), message: 'Password does not meet all the requirements below.' },
            confirmPassword: { test: value => value !== '' && value === form.elements.password.value, message: 'Passwords do not match.' },
            terms: { test: value => value === true, message: 'You must accept the terms to continue.' }
        };

        function validate(name) {
            const rule = rules[name];

            if (rule.when && !rule.when()) {
                FormKit.showError(form, name, '');
                return true;
            }

            const input = form.elements[name];
            const value = input.type === 'checkbox' ? input.checked : input.value;
            const valid = rule.test(value);
            FormKit.showError(form, name, valid ? '' : rule.message);
            return valid;
        }

        function readCrops() {
            return [...cropRows.querySelectorAll('.crop-row')].map(row => ({
                name: row.querySelector('select').value,
                quantity: Number(row.querySelector('input').value)
            }));
        }

        function validateCrops() {
            if (role() !== 'FARMER') {
                FormKit.showError(form, 'crops', '');
                return true;
            }

            const seen = new Set();
            let message = '';

            readCrops().forEach(crop => {
                if (!crop.name || !Validators.wholeNumber(String(crop.quantity || ''), 1, 100000)) {
                    message = 'Select a crop and enter a quantity between 1 and 100000 quintals in every row.';
                } else if (seen.has(crop.name)) {
                    message = 'Each crop can only be added once.';
                }
                seen.add(crop.name);
            });

            FormKit.showError(form, 'crops', message);
            return !message;
        }

        function syncRemoveButtons() {
            const rows = cropRows.querySelectorAll('.crop-row');
            rows.forEach(row => {
                row.querySelector('.icon-btn').disabled = rows.length === 1;
            });
        }

        function addCropRow() {
            if (cropRows.children.length >= 6) {
                UI.toast('You can add up to 6 crops.', 'error');
                return;
            }

            const row = document.createElement('div');
            row.className = 'crop-row';
            row.innerHTML = `
                <select aria-label="Crop">${UI.options(CROP_OPTIONS, 'Select crop')}</select>
                <input type="number" min="1" max="100000" placeholder="Quintals" aria-label="Quantity in quintals">
                <button type="button" class="icon-btn" aria-label="Remove crop">&times;</button>`;
            cropRows.appendChild(row);
            syncRemoveButtons();
        }

        function updatePasswordMeter() {
            const value = form.elements.password.value;
            const checks = Validators.passwordChecks(value);
            const level = Validators.passwordLevel(value);

            ruleItems.forEach(item => item.classList.toggle('ok', checks[item.dataset.rule]));
            strengthBar.dataset.level = level;
            strengthLabel.textContent = level ? 'Password strength: ' + PASSWORD_LEVELS[level] : '';
        }

        function applyRole() {
            const isFarmer = role() === 'FARMER';
            farmerFields.hidden = !isFarmer;
            buyerBusiness.hidden = isFarmer;
            buyerGst.hidden = isFarmer;
            FormKit.showError(form, 'crops', '');
            FormKit.showError(form, 'businessName', '');
            FormKit.showError(form, 'gstNumber', '');
        }

        function showSuccess(user) {
            const firstName = UI.escape(user.fullName.split(' ')[0]);
            const roleLabel = user.role === 'FARMER' ? 'farmer' : 'buyer';

            el.querySelector('#registerCard').innerHTML = `
                <div class="success-panel">
                    <div class="success-icon">&#10003;</div>
                    <h2>Welcome to AgriNetwork, ${firstName}!</h2>
                    <p>Your ${roleLabel} account has been created successfully.</p>
                    <ul class="summary-list">
                        <li><span>Email</span><strong>${UI.escape(user.email)}</strong></li>
                        <li><span>Mobile</span><strong>${UI.escape(user.mobile || '-')}</strong></li>
                        <li><span>District</span><strong>${UI.escape(user.district || '-')}</strong></li>
                    </ul>
                    <div class="hero-buttons">
                        <a href="#/markets" class="cta-btn">Explore Market Prices</a>
                        ${AuthService.isLoggedIn() ? '' : '<a href="#/login" class="cta-btn secondary-cta">Log In</a>'}
                    </div>
                </div>`;
        }

        Object.keys(rules).forEach(name => {
            const input = form.elements[name];
            const eventName = input.type === 'checkbox' ? 'change' : 'input';

            input.addEventListener('blur', () => validate(name));
            input.addEventListener(eventName, () => {
                if (input.classList.contains('invalid') || input.type === 'checkbox') {
                    validate(name);
                }
            });
        });

        form.elements.password.addEventListener('input', () => {
            updatePasswordMeter();
            if (form.elements.confirmPassword.value) {
                validate('confirmPassword');
            }
        });

        form.querySelectorAll('input[name="role"]').forEach(radio => radio.addEventListener('change', applyRole));
        addCrop.addEventListener('click', addCropRow);

        cropRows.addEventListener('click', event => {
            const button = event.target.closest('.icon-btn');
            if (button && !button.disabled) {
                button.closest('.crop-row').remove();
                syncRemoveButtons();
                validateCrops();
            }
        });
        cropRows.addEventListener('change', validateCrops);

        form.addEventListener('submit', async event => {
            event.preventDefault();

            const results = Object.keys(rules).map(name => validate(name));
            const cropsValid = validateCrops();

            if (!results.every(Boolean) || !cropsValid) {
                const firstInvalid = form.querySelector('.invalid') || cropRows;
                firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                UI.toast('Please fix the highlighted fields.', 'error');
                return;
            }

            const isBuyer = role() === 'BUYER';
            const payload = {
                role: role(),
                fullName: form.elements.fullName.value.trim(),
                email: form.elements.email.value.trim(),
                mobile: form.elements.mobile.value.trim(),
                district: form.elements.district.value,
                password: form.elements.password.value,
                confirmPassword: form.elements.confirmPassword.value,
                businessName: isBuyer ? form.elements.businessName.value.trim() : '',
                gstNumber: isBuyer ? form.elements.gstNumber.value.trim().toUpperCase() : '',
                crops: isBuyer ? [] : readCrops()
            };

            submit.disabled = true;
            submit.textContent = 'Creating account...';

            try {
                const user = await AuthService.register(payload);
                showSuccess(user);
                UI.toast('Account created successfully.');
            } catch (error) {
                UI.toast(error.message, 'error');
                submit.disabled = false;
                submit.textContent = 'Create Account';
            }
        });

        addCropRow();
        applyRole();
        updatePasswordMeter();
    }
};

const LoginView = {
    title: 'Log In',

    template() {
        return `
            <section class="form-section container">
                <div class="form-card narrow">
                    <h2 class="section-title">Welcome Back</h2>
                    <p class="section-subtitle">Log in to access your AgriNetwork account.</p>

                    <form id="loginForm" novalidate>
                        <div class="form-grid single">
                            ${FormKit.textField({ id: 'loginEmail', name: 'email', label: 'Email Address', type: 'email', autocomplete: 'email', placeholder: 'you@example.com' })}
                            ${FormKit.passwordField({ id: 'loginPassword', name: 'password', label: 'Password', placeholder: 'Enter your password', autocomplete: 'current-password' })}
                        </div>
                        <button type="submit" class="form-submit" id="loginSubmit">Log In</button>
                    </form>

                    <p class="form-note">New to AgriNetwork? <a href="#/register">Create an account</a></p>
                </div>
            </section>`;
    },

    init(el) {
        const form = el.querySelector('#loginForm');
        const submit = el.querySelector('#loginSubmit');

        FormKit.bindPasswordToggles(form);

        form.addEventListener('submit', async event => {
            event.preventDefault();

            const email = form.elements.email.value.trim();
            const password = form.elements.password.value;
            const emailValid = Validators.email(email);
            const passwordValid = password.length > 0;

            FormKit.showError(form, 'email', emailValid ? '' : 'Enter a valid email address.');
            FormKit.showError(form, 'password', passwordValid ? '' : 'Enter your password.');

            if (!emailValid || !passwordValid) {
                return;
            }

            submit.disabled = true;
            submit.textContent = 'Logging in...';

            try {
                const user = await AuthService.login({ email, password });
                UI.toast('Welcome back, ' + user.fullName.split(' ')[0] + '!');
                Router.navigate('/listings');
            } catch (error) {
                UI.toast(error.message, 'error');
                submit.disabled = false;
                submit.textContent = 'Log In';
            }
        });
    }
};

Router.register('/register', RegisterView);
Router.register('/login', LoginView);
