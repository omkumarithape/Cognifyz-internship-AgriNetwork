const LISTING_STATUSES = ['AVAILABLE', 'NEGOTIATING', 'SOLD'];

function statusLabel(status) {
    return status.charAt(0) + status.slice(1).toLowerCase();
}

const ListingsView = {
    title: 'Produce Listings',

    template() {
        return `
            <header class="page-banner">
                <div class="container">
                    <h1>Farmer Produce Listings</h1>
                    <p>Publish your harvest, compare your expected rate with market prices, and let buyers reach you directly.</p>
                </div>
            </header>

            <section class="container listing-section">
                <div class="form-card wide" id="listingFormCard">
                    <h2 id="listingFormTitle">Add a New Listing</h2>
                    <form id="listingForm" novalidate>
                        <div class="form-grid">
                            ${FormKit.textField({ id: 'lsName', name: 'farmerName', label: 'Farmer Name', autocomplete: 'name', placeholder: 'e.g., Ramesh Patil' })}
                            ${FormKit.textField({ id: 'lsMobile', name: 'mobile', label: 'Mobile Number', type: 'tel', autocomplete: 'tel', placeholder: '10-digit mobile number' })}

                            <div class="form-field">
                                <label for="lsCrop">Crop</label>
                                <select id="lsCrop" name="crop">${UI.options(CROP_OPTIONS, 'Select crop')}</select>
                                <small class="form-error" data-error="crop"></small>
                            </div>

                            <div class="form-field">
                                <label for="lsDistrict">District</label>
                                <select id="lsDistrict" name="district">${UI.options(DISTRICTS, 'Select district')}</select>
                                <small class="form-error" data-error="district"></small>
                            </div>

                            ${FormKit.textField({ id: 'lsQuantity', name: 'quantityQuintal', label: 'Quantity (Quintal)', type: 'number', placeholder: 'e.g., 50' })}

                            <div class="form-field">
                                <label for="lsPrice">Expected Price (Rs. / Quintal)</label>
                                <input type="number" id="lsPrice" name="expectedPrice" placeholder="e.g., 2400">
                                <small class="form-error" data-error="expectedPrice"></small>
                                <small class="field-hint" id="priceHint"></small>
                            </div>

                            <div class="form-field">
                                <label for="lsStatus">Status</label>
                                <select id="lsStatus" name="status">
                                    ${LISTING_STATUSES.map(status => `<option value="${status}">${statusLabel(status)}</option>`).join('')}
                                </select>
                            </div>
                        </div>

                        <div class="form-actions">
                            <button type="submit" class="form-submit" id="listingSubmit">Publish Listing</button>
                            <button type="button" class="ghost-btn" id="listingCancel" hidden>Cancel Edit</button>
                        </div>
                    </form>
                </div>

                <p class="notice" id="listingNotice" hidden>Only farmer accounts can publish produce listings. You can still browse and contact farmers below.</p>

                <div class="filter-bar">
                    <input type="text" id="listingSearch" placeholder="Search by farmer, crop or district...">
                    <select id="listingCrop" aria-label="Filter by crop"><option value="">All crops</option></select>
                    <select id="listingStatusFilter" aria-label="Filter by status"><option value="">All statuses</option></select>
                </div>

                <div class="table-wrap">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Farmer</th>
                                <th>Crop</th>
                                <th>Quantity</th>
                                <th>Expected Price</th>
                                <th>District</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="listingBody">
                            <tr><td colspan="7" class="empty-state">Loading listings...</td></tr>
                        </tbody>
                    </table>
                </div>
            </section>`;
    },

    async init(el) {
        const form = el.querySelector('#listingForm');
        const formCard = el.querySelector('#listingFormCard');
        const formTitle = el.querySelector('#listingFormTitle');
        const notice = el.querySelector('#listingNotice');
        const submit = el.querySelector('#listingSubmit');
        const cancel = el.querySelector('#listingCancel');
        const priceHint = el.querySelector('#priceHint');
        const body = el.querySelector('#listingBody');
        const search = el.querySelector('#listingSearch');
        const cropFilter = el.querySelector('#listingCrop');
        const statusFilter = el.querySelector('#listingStatusFilter');

        const sessionUser = AuthService.user();
        let listings = [];
        let averages = {};
        let editingId = null;

        cropFilter.insertAdjacentHTML('beforeend', CROP_OPTIONS.map(crop => `<option value="${crop}">${crop}</option>`).join(''));
        statusFilter.insertAdjacentHTML('beforeend', LISTING_STATUSES.map(status => `<option value="${status}">${statusLabel(status)}</option>`).join(''));

        const rules = {
            farmerName: { test: value => Validators.fullName(value), message: 'Enter a valid farmer name (letters only, 3-60 characters).' },
            mobile: { test: value => Validators.mobile(value), message: 'Enter a valid 10-digit mobile number starting with 6-9.' },
            crop: { test: value => Validators.required(value), message: 'Select a crop.' },
            district: { test: value => Validators.required(value), message: 'Select a district.' },
            quantityQuintal: { test: value => Validators.wholeNumber(value, 1, 100000), message: 'Enter a quantity between 1 and 100000 quintals.' },
            expectedPrice: { test: value => Validators.wholeNumber(value, 1, 1000000), message: 'Enter a price between Rs. 1 and Rs. 10,00,000.' }
        };

        function validate(name) {
            const valid = rules[name].test(form.elements[name].value);
            FormKit.showError(form, name, valid ? '' : rules[name].message);
            return valid;
        }

        function lockIdentity(locked) {
            form.elements.farmerName.readOnly = locked && Boolean(sessionUser && sessionUser.fullName);
            form.elements.mobile.readOnly = locked && Boolean(sessionUser && sessionUser.mobile);
        }

        function resetForm() {
            editingId = null;
            form.reset();
            Object.keys(rules).forEach(name => FormKit.showError(form, name, ''));
            formTitle.textContent = 'Add a New Listing';
            submit.textContent = 'Publish Listing';
            cancel.hidden = true;
            priceHint.textContent = '';

            if (sessionUser) {
                form.elements.farmerName.value = sessionUser.fullName || '';
                form.elements.mobile.value = sessionUser.mobile || '';
                form.elements.district.value = sessionUser.district || '';
            }
            lockIdentity(true);
        }

        function updateHint() {
            const crop = form.elements.crop.value;
            const average = averages[crop];

            if (!crop || !average) {
                priceHint.textContent = '';
                return;
            }

            const price = Number(form.elements.expectedPrice.value);
            let text = 'Market average for ' + crop + ': ' + UI.formatPrice(average);

            if (price > 0) {
                const difference = Math.round(((price - average) / average) * 100);
                text += difference === 0 ? ' (matches the market)' : ' (' + Math.abs(difference) + '% ' + (difference > 0 ? 'above' : 'below') + ' market)';
            }
            priceHint.textContent = text;
        }

        function renderRows() {
            const query = search.value.trim().toLowerCase();
            const visible = listings.filter(listing => {
                const haystack = [listing.farmerName, listing.crop, listing.district].join(' ').toLowerCase();
                return (!query || haystack.includes(query))
                    && (!cropFilter.value || listing.crop === cropFilter.value)
                    && (!statusFilter.value || listing.status === statusFilter.value);
            });

            if (!visible.length) {
                body.innerHTML = '<tr><td colspan="7" class="empty-state">No listings found.</td></tr>';
                return;
            }

            body.innerHTML = visible.map(listing => {
                const actions = ListingPolicy.canManage(listing)
                    ? `<button type="button" class="mini-btn" data-edit="${listing.id}">Edit</button>
                       <button type="button" class="mini-btn danger" data-delete="${listing.id}">Delete</button>`
                    : '-';

                return `
                    <tr>
                        <td data-label="Farmer"><strong>${UI.escape(listing.farmerName)}</strong><small>${UI.escape(listing.mobile || '')}</small></td>
                        <td data-label="Crop">${UI.escape(listing.crop)}</td>
                        <td data-label="Quantity">${listing.quantityQuintal} Quintal</td>
                        <td data-label="Expected Price">${UI.formatPrice(listing.expectedPrice)}</td>
                        <td data-label="District">${UI.escape(listing.district)}</td>
                        <td data-label="Status"><span class="badge badge-${listing.status.toLowerCase()}">${statusLabel(listing.status)}</span></td>
                        <td data-label="Actions" class="actions-cell">${actions}</td>
                    </tr>`;
            }).join('');
        }

        async function loadListings() {
            try {
                listings = await Api.get('/listings');
                renderRows();
            } catch (error) {
                body.innerHTML = `<tr><td colspan="7" class="empty-state error">${UI.escape(error.message)}</td></tr>`;
            }
        }

        function startEdit(listing) {
            editingId = listing.id;
            Object.keys(rules).forEach(name => {
                form.elements[name].value = listing[name] ?? '';
            });
            form.elements.status.value = listing.status;
            formTitle.textContent = 'Edit Listing';
            submit.textContent = 'Update Listing';
            cancel.hidden = false;
            lockIdentity(true);
            updateHint();
            formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }

        if (!ListingPolicy.canCreate()) {
            formCard.hidden = true;
            notice.hidden = false;
        }

        Object.keys(rules).forEach(name => {
            const input = form.elements[name];
            input.addEventListener('blur', () => validate(name));
            input.addEventListener('input', () => {
                if (input.classList.contains('invalid')) {
                    validate(name);
                }
            });
        });

        form.elements.crop.addEventListener('change', updateHint);
        form.elements.expectedPrice.addEventListener('input', updateHint);
        cancel.addEventListener('click', resetForm);
        search.addEventListener('input', renderRows);
        cropFilter.addEventListener('change', renderRows);
        statusFilter.addEventListener('change', renderRows);

        form.addEventListener('submit', async event => {
            event.preventDefault();

            const results = Object.keys(rules).map(name => validate(name));
            if (!results.every(Boolean)) {
                UI.toast('Please fix the highlighted fields.', 'error');
                return;
            }

            const payload = {
                farmerName: form.elements.farmerName.value.trim(),
                mobile: form.elements.mobile.value.trim(),
                crop: form.elements.crop.value,
                quantityQuintal: Number(form.elements.quantityQuintal.value),
                expectedPrice: Number(form.elements.expectedPrice.value),
                district: form.elements.district.value,
                status: form.elements.status.value
            };

            submit.disabled = true;

            try {
                if (editingId) {
                    await Api.put('/listings/' + editingId, payload);
                    UI.toast('Listing updated successfully.');
                } else {
                    await Api.post('/listings', payload);
                    UI.toast('Listing published successfully.');
                }
                resetForm();
                await loadListings();
            } catch (error) {
                UI.toast(error.message, 'error');
            } finally {
                submit.disabled = false;
            }
        });

        body.addEventListener('click', async event => {
            const editButton = event.target.closest('[data-edit]');
            const deleteButton = event.target.closest('[data-delete]');

            if (editButton) {
                const listing = listings.find(item => item.id === Number(editButton.dataset.edit));
                if (listing) {
                    startEdit(listing);
                }
            }

            if (deleteButton && window.confirm('Delete this listing permanently?')) {
                try {
                    await Api.remove('/listings/' + deleteButton.dataset.delete);
                    UI.toast('Listing deleted.');
                    if (editingId === Number(deleteButton.dataset.delete)) {
                        resetForm();
                    }
                    await loadListings();
                } catch (error) {
                    UI.toast(error.message, 'error');
                }
            }
        });

        resetForm();
        MarketSource.cropAverages().then(result => {
            averages = result;
            updateHint();
        }).catch(() => {});
        await loadListings();
    }
};

Router.register('/listings', ListingsView);
