
const API = '/api/v1/products';

const form = document.getElementById('productForm');
const productIdInput = document.getElementById('productId');
const productNameInput = document.getElementById('productName');
const categoryInput = document.getElementById('category');
const priceInput = document.getElementById('price');
const quantityInput = document.getElementById('quantity');
const formTitle = document.getElementById('formTitle');
const saveBtn = document.getElementById('saveBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const productTableBody = document.getElementById('productTableBody');
const reportTitle = document.getElementById('reportTitle');
const totalProducts = document.getElementById('totalProducts');
const alertBox = document.getElementById('alertBox');

const suggestions = document.getElementById('modelSuggestions');
const hint = document.getElementById('modelHint');

let deleteId = null;
let deleteModal = null;
let productModal;
let currentProducts = [];
let catalog = [];
let catalogReady = false;
let activeReport = null;
let autoMatch = null;
let autoValues = {};


// ========================================
// LAPTOP SPECIFICATIONS
// ========================================

const presets = {

    'hp pavilion 15': [
        '16 GB', '512 GB SSD', 'Intel Core i5'
    ],

    'hp victus 15': [
        '16 GB', '512 GB SSD', 'AMD Ryzen 5'
    ],

    'hp envy x360': [
        '16 GB', '512 GB SSD', 'Intel Core i7'
    ],

    'dell inspiron 15': [
        '8 GB', '512 GB SSD', 'Intel Core i5'
    ],

    'dell xps 13': [
        '16 GB', '512 GB SSD', 'Intel Core Ultra 7'
    ],

    'dell alienware': [
        '32 GB', '1 TB SSD', 'Intel Core i7'
    ],

    'lenovo ideapad slim 3': [
        '8 GB', '512 GB SSD', 'Intel Core i5'
    ],

    'lenovo thinkpad e14': [
        '16 GB', '512 GB SSD', 'Intel Core i5'
    ],

    'lenovo legion 5': [
        '16 GB', '1 TB SSD', 'AMD Ryzen 7'
    ],

    'lenovo yoga slim 7': [
        '16 GB', '512 GB SSD', 'AMD Ryzen 7'
    ],

    'asus vivobook 15': [
        '8 GB', '512 GB SSD', 'Intel Core i5'
    ],

    'asus zenbook 14': [
        '16 GB', '1 TB SSD', 'Intel Core Ultra 7'
    ],

    'asus rog strix g16': [
        '16 GB', '1 TB SSD', 'Intel Core i7'
    ],

    'asus tuf gaming a15': [
        '16 GB', '512 GB SSD', 'AMD Ryzen 7'
    ],

    'acer aspire 5': [
        '8 GB', '512 GB SSD', 'Intel Core i5'
    ],

    'acer nitro v 15': [
        '16 GB', '512 GB SSD', 'Intel Core i5'
    ],

    'acer swift go 14': [
        '16 GB', '512 GB SSD', 'Intel Core Ultra 5'
    ],

    'apple macbook air': [
        '16 GB', '256 GB SSD', 'Apple M3'
    ],

    'apple macbook pro': [
        '18 GB', '512 GB SSD', 'Apple M3 Pro'
    ],

    'msi katana 15': [
        '16 GB', '1 TB SSD', 'Intel Core i7'
    ]

};


// ========================================
// INITIALIZE APPLICATION
// ========================================

window.addEventListener('DOMContentLoaded', () => {

    deleteModal = new bootstrap.Modal(
        document.getElementById('deleteModal')
    );

    productModal = new bootstrap.Modal(
        document.getElementById('productModal')
    );

    document.getElementById('addBtn')
        .addEventListener('click', () => {

            resetForm();
            productModal.show();
            refreshCatalog();

        });

    document.getElementById('sortQuantity')
        .addEventListener('change', displayProducts);

    loadProducts();

});


// ========================================
// ADD AND UPDATE PRODUCT
// ========================================

form.addEventListener('submit', async event => {

    event.preventDefault();

    if (!validProductName(productNameInput.value)) {

        productNameInput.setCustomValidity(
            'Enter a valid product name.'
        );

        productNameInput.reportValidity();

        return;
    }

    const payload = {

        productName:
            autoMatch &&
            autoMatch.query === norm(productNameInput.value)
                ? autoMatch.product.productName
                : productNameInput.value.trim(),

        category: categoryInput.value.trim(),

        brand: document.getElementById('brand')
            .value.trim(),

        ram: document.getElementById('ram')
            .value.trim(),

        storage: document.getElementById('storage')
            .value.trim(),

        processor: document.getElementById('processor')
            .value.trim(),

        description: document.getElementById('description')
            .value.trim(),

        price: Number(priceInput.value),

        quantity: Number(quantityInput.value)

    };

    if (
        !validProductName(payload.productName) ||
        !payload.category ||
        !payload.brand ||
        priceInput.value === '' ||
        quantityInput.value === '' ||
        !Number.isFinite(payload.price) ||
        !Number.isInteger(payload.quantity) ||
        payload.price <= 0 ||
        payload.price > 99999999.99 ||
        payload.quantity < 0 ||
        payload.quantity > 2147483647
    ) {

        showAlert(
            'Enter valid product details. Price must be greater than zero and quantity cannot be negative.',
            'danger'
        );

        return;
    }

    const id = productIdInput.value;

    const method = id ? 'PUT' : 'POST';

    const url = id ? `${API}/${id}` : API;

    saveBtn.disabled = true;

    try {

        await request(url, {

            method: method,

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify(payload)

        });

        showAlert(

            id
                ? 'Product updated successfully.'
                : 'Product added successfully.',

            'success'

        );

        productModal.hide();

        resetForm();

        try {

            await refreshView();

        } catch (error) {

            showAlert(
                'Product saved, but refresh failed: ' +
                error.message,
                'warning'
            );

        }

    } catch (error) {

        showAlert(error.message, 'danger');

    } finally {

        saveBtn.disabled = false;

    }

});


// ========================================
// LOAD PRODUCTS
// ========================================

async function loadProducts() {

    try {

        const products = await request(API);

        activeReport = null;

        document.getElementById('searchProducts')
            .value = '';

        reportTitle.textContent = 'All Products';

        currentProducts = products;

        catalog = products;

        catalogReady = true;

        displayProducts();

    } catch (error) {

        showAlert(
            'Could not load products: ' + error.message,
            'danger'
        );

    }

}


// ========================================
// INVALID REPORT HANDLING
// ========================================

function showInvalidReport(title, message) {

    currentProducts = [];

    activeReport = {

        invalid: true,

        title: title,

        message: message

    };

    reportTitle.textContent = title;

    document.getElementById('searchProducts')
        .value = '';

    displayProducts();

    showAlert(message, 'danger');

}


// ========================================
// MINIMUM PRICE REPORT - CORRECTED
// ========================================

document.getElementById('priceReportBtn')
    .addEventListener('click', async () => {

        const value = document.getElementById('minPrice')
            .value;

        const minPrice = Number(value);

        // Negative and empty prices are rejected
        if (
            value.trim() === '' ||
            !Number.isFinite(minPrice) ||
            minPrice < 0
        ) {

            showInvalidReport(

                'Invalid Minimum Price',

                'Minimum price must be 0 or greater. Enter a valid price.'

            );

            return;
        }

        alertBox.innerHTML = '';

        await runReport(

            `${API}/reports/price?minPrice=${encodeURIComponent(value)}`,

            `Products with price ≥ ₹${minPrice.toFixed(2)}`

        );

    });


// ========================================
// CATEGORY REPORT
// ========================================

document.getElementById('categoryReportBtn')
    .addEventListener('click', async () => {

        const category = document
            .getElementById('categoryFilter')
            .value.trim();

        if (!category) {

            showInvalidReport(

                'Invalid Category',

                'Please select a category.'

            );

            return;
        }

        alertBox.innerHTML = '';

        await runReport(

            `${API}/reports/category?category=${encodeURIComponent(category)}`,

            `Category: ${category}`

        );

    });


// ========================================
// TOP STOCK REPORT
// ========================================

document.getElementById('topStockBtn')
    .addEventListener('click', async () => {

        const limit = Number(
            document.getElementById('topLimit').value
        );

        if (
            !Number.isInteger(limit) ||
            limit < 1 ||
            limit > 100
        ) {

            showInvalidReport(

                'Invalid Top Stock Limit',

                'Top-stock limit must be between 1 and 100.'

            );

            return;
        }

        alertBox.innerHTML = '';

        await runReport(

            `${API}/reports/top-stock?limit=${limit}`,

            `Top ${limit} Products by Quantity`

        );

    });


// ========================================
// EXECUTE REPORT
// ========================================

async function runReport(url, title) {

    // Keep track of this report request
    const pendingReport = {
        url,
        title
    };

    activeReport = pendingReport;

    try {

        const products = await request(url);

        // Ignore an old response if another report was selected
        if (activeReport !== pendingReport) return;

        if (url === API) {

            catalog = products;

            catalogReady = true;

        }

        document.getElementById('searchProducts')
            .value = '';

        reportTitle.textContent = title;

        currentProducts = products;

        displayProducts();

        document.getElementById('inventory')
            .scrollIntoView({

                behavior: 'smooth',

                block: 'start'

            });

    } catch (error) {

        if (activeReport !== pendingReport) return;

        showInvalidReport(

            'Report Failed',

            'Report failed: ' + error.message

        );

    }

}


// ========================================
// AUTOMATIC REPORT REFRESH
// ========================================

async function refreshView() {

    catalog = await request(API);

    catalogReady = true;

    const report = activeReport;

    if (report && report.invalid) {

        // Keep results empty when report input is invalid
        currentProducts = [];

    } else if (report && report.low) {

        currentProducts = catalog.filter(

            p => Number(p.quantity) < 10

        );

    } else if (report && report.url !== API) {

        const products = await request(report.url);

        if (activeReport !== report) return;

        currentProducts = products;

    } else {

        currentProducts = catalog;

    }

    reportTitle.textContent = report

        ? (
            report.low
                ? 'Low-stock products'
                : report.title
        )

        : 'All Products';

    displayProducts();

}


// ========================================
// REPORTS BUTTON
// ========================================

async function openReports() {

    const panel = document.getElementById('reportsPanel');

    panel.hidden = false;

    setActiveNav('navReports');

    alertBox.innerHTML = '';

    const pendingReport = {

        url: API,

        title: 'All Products Report'

    };

    activeReport = pendingReport;

    try {

        const products = await request(API);

        if (activeReport !== pendingReport) return;

        catalog = products;

        catalogReady = true;

        currentProducts = catalog;

        reportTitle.textContent = pendingReport.title;

        document.getElementById('searchProducts')
            .value = '';

        displayProducts();

        panel.scrollIntoView({

            behavior: 'smooth',

            block: 'start'

        });

    } catch (error) {

        if (activeReport !== pendingReport) return;

        showInvalidReport(

            'Unable to Load Reports',

            error.message

        );

    }

}


// ========================================
// LOW STOCK REPORT
// ========================================

async function showLow() {

    try {

        catalog = await request(API);

        catalogReady = true;

        activeReport = {
            low: true
        };

        currentProducts = catalog.filter(

            p => Number(p.quantity) < 10

        );

        reportTitle.textContent = 'Low-stock products';

        document.getElementById('searchProducts')
            .value = '';

        document.getElementById('reportsPanel')
            .hidden = true;

        alertBox.innerHTML = '';

        setActiveNav('navLow');

        displayProducts();

        document.getElementById('inventory')
            .scrollIntoView({

                behavior: 'smooth'

            });

    } catch (error) {

        showAlert(error.message, 'danger');

    }

}


// ========================================
// NAVIGATION
// ========================================

function setActiveNav(id) {

    document.querySelectorAll('.nav-item')
        .forEach(button => {

            button.classList.remove('active');

        });

    document.getElementById(id)
        .classList.add('active');

}

for (const id of ['navReports', 'viewReports']) {

    document.getElementById(id)
        .addEventListener('click', openReports);

}

for (const id of ['navLow', 'reviewStock', 'seeLow']) {

    document.getElementById(id)
        .addEventListener('click', showLow);

}

document.getElementById('navAdd')
    .addEventListener('click', () => {

        document.getElementById('addBtn').click();

    });

async function showDashboard() {

    activeReport = null;

    document.getElementById('reportsPanel')
        .hidden = true;

    alertBox.innerHTML = '';

    setActiveNav('navDashboard');

    await loadProducts();

}

document.getElementById('navDashboard')
    .addEventListener('click', async () => {

        await showDashboard();

        window.scrollTo({

            top: 0,

            behavior: 'smooth'

        });

    });

document.getElementById('closeReports')
    .addEventListener('click', showDashboard);

document.getElementById('refreshBtn')
    .addEventListener('click', () => {

        alertBox.innerHTML = '';

        if (document.getElementById('reportsPanel').hidden) {

            loadProducts();

        } else {

            openReports();

        }

    });

document.getElementById('seeTop')
    .addEventListener('click', () => {

        alertBox.innerHTML = '';

        runReport(

            API + '/reports/top-stock?limit=20',

            'Top stocked products'

        );

    });

cancelEditBtn.addEventListener('click', resetForm);


// ========================================
// SEARCH AND SORT PRODUCTS
// ========================================

document.getElementById('searchProducts')
    .addEventListener('input', displayProducts);

function displayProducts() {

    const q = norm(

        document.getElementById('searchProducts').value

    );

    const products = currentProducts.filter(p =>

        norm([

            p.productName,

            p.brand,

            p.category,

            p.ram,

            p.storage,

            p.processor

        ].join(' ')).includes(q)

    );

    const sort = document.getElementById('sortQuantity')
        .value;

    if (sort !== 'none') {

        products.sort((a, b) =>

            sort === 'asc'

                ? a.quantity - b.quantity

                : b.quantity - a.quantity

        );

    }

    totalProducts.textContent = products.length;

    renderProducts(products);

    renderOverview();

}


// ========================================
// DISPLAY PRODUCT CARDS
// ========================================

function renderProducts(products) {

    // Show empty results when report input is invalid
    if (activeReport && activeReport.invalid) {

        productTableBody.innerHTML = `

            <div class="empty-state"
                 style="padding:40px;text-align:center;">

                <h4 style="color:#dc2626;">

                    No Products Displayed

                </h4>

                <p>

                    ${escapeHtml(activeReport.message)}

                </p>

            </div>

        `;

        return;
    }

    if (!products.length) {

        productTableBody.innerHTML = `

            <div class="empty-state">

                No matching products found.

            </div>

        `;

        return;
    }

    const max = Math.max(

        10,

        ...catalog.map(p => Number(p.quantity) || 0)

    );

    productTableBody.innerHTML = products.map(p => {

        const low = Number(p.quantity) < 10;

        const specs = [

            p.ram,

            p.storage,

            p.processor

        ].filter(Boolean)
            .map(escapeHtml)
            .join(' · ');

        const percentage = Math.max(

            0,

            Math.min(
                100,
                Number(p.quantity) / max * 100
            )

        );

        return `

            <article class="product-card">

                <div class="product-identity">

                    <div class="laptop-icon"
                         aria-hidden="true">

                        <svg viewBox="0 0 32 32"
                             width="29"
                             height="29"
                             fill="none"
                             stroke="currentColor"
                             stroke-width="1.6">

                            <rect x="6" y="5"
                                  width="20"
                                  height="16"
                                  rx="2"/>

                            <path d="M3 25h26l-3-4H6z"/>

                        </svg>

                    </div>

                    <div>

                        <strong>

                            ${escapeHtml(p.productName)}

                        </strong>

                        <small>

                            #${Number(p.productId)} ·
                            ${escapeHtml(p.brand)} ·
                            ${escapeHtml(p.category)}

                        </small>

                        ${specs

                            ? `<small class="specs">
                                ${specs}
                               </small>`

                            : ''

                        }

                    </div>

                </div>


                <div class="stock-meter ${low ? 'is-low' : ''}">

                    <div>

                        <small>Stock</small>

                        <small>

                            ${Number(p.quantity)} units

                            ${low ? '(Low)' : ''}

                        </small>

                    </div>

                    <div class="track">

                        <i style="width:${percentage}%"></i>

                    </div>

                </div>


                <strong class="product-price">

                    ${money(p.price)}

                </strong>


                <div class="product-actions">

                    <button class="subtle-btn"
                            onclick="editProduct(${Number(p.productId)})"
                            title="Edit product">

                        ✎ <span>Edit</span>

                    </button>

                    <button class="subtle-btn delete-btn"
                            data-delete-id="${Number(p.productId)}"
                            data-name="${escapeHtml(p.productName)}"
                            title="Delete product">

                        × <span>Delete</span>

                    </button>

                </div>

            </article>

        `;

    }).join('');

}


// ========================================
// DASHBOARD OVERVIEW
// ========================================

function renderOverview() {

    const low = catalog.filter(

        p => Number(p.quantity) < 10

    );

    const stocked = catalog.filter(

        p => Number(p.quantity) > 0

    ).length;

    const healthy = catalog.length - low.length;

    const counts = Object.create(null);

    catalog.forEach(p => {

        counts[p.category] =

            (counts[p.category] || 0) + 1;

    });

    const top = Object.entries(counts)

        .sort((a, b) => b[1] - a[1])[0];

    const set = (id, value) => {

        document.getElementById(id).textContent = value;

    };

    set(

        'heroTitle',

        `You have ${stocked} product${stocked === 1 ? '' : 's'} in stock`

    );

    set(

        'stockPill',

        `${stocked} products in stock`

    );

    set('metricTotal', catalog.length);

    set('metricLow', low.length);

    set('metricCategory', top ? top[0] : '—');

    set(

        'alertCount',

        `${low.length} products are currently below the 10-unit minimum threshold.`

    );

    const pct = catalog.length

        ? Math.round(healthy / catalog.length * 100)

        : 0;

    set(

        'healthText',

        `${pct}% adequately stocked`

    );

    document.getElementById('healthBar')
        .style.width = pct + '%';

    const mini = (p, isLow) => `

        <article class="insight-card">

            <strong>

                ${escapeHtml(p.productName)}

            </strong>

            <small>

                Stock: ${Number(p.quantity)} units

                ${isLow ? 'left' : 'available'}

            </small>

            <span class="mini-badge ${isLow ? 'low' : ''}">

                ${isLow ? 'Low Stock' : 'Top Stock'}

            </span>

        </article>

    `;

    document.getElementById('lowList').innerHTML = low

        .sort((a, b) => a.quantity - b.quantity)

        .slice(0, 3)

        .map(p => mini(p, true))

        .join('')

        || '<p class="empty-state">No low-stock products.</p>';

    document.getElementById('topList').innerHTML = [...catalog]

        .sort((a, b) => b.quantity - a.quantity)

        .slice(0, 4)

        .map(p => mini(p, false))

        .join('')

        || '<p class="empty-state">No inventory yet.</p>';

}


// ========================================
// EDIT PRODUCT
// ========================================

async function editProduct(id) {

    try {

        const product = await request(`${API}/${id}`);

        resetForm();

        productIdInput.value = product.productId;

        productNameInput.value = product.productName;

        categoryInput.value = product.category;

        document.getElementById('brand').value =
            product.brand ?? '';

        document.getElementById('ram').value =
            product.ram ?? '';

        document.getElementById('storage').value =
            product.storage ?? '';

        document.getElementById('processor').value =
            product.processor ?? '';

        document.getElementById('description').value =
            product.description ?? '';

        priceInput.value = product.price;

        quantityInput.value = product.quantity;

        formTitle.textContent =

            `Edit Product #${product.productId}`;

        saveBtn.textContent = 'Update Product';

        document.getElementById('formAlert')
            .innerHTML = '';

        productModal.show();

    } catch (error) {

        showAlert(error.message, 'danger');

    }

}


// ========================================
// DELETE PRODUCT
// ========================================

productTableBody.addEventListener('click', event => {

    const button = event.target.closest('[data-delete-id]');

    if (button) {

        askDelete(

            Number(button.dataset.deleteId),

            button.dataset.name

        );

    }

});

function askDelete(id, name) {

    deleteId = id;

    document.getElementById('deleteProductName')
        .textContent = name;

    deleteModal.show();

}

document.getElementById('confirmDeleteBtn')
    .addEventListener('click', async () => {

        if (!deleteId) return;

        const button = document.getElementById(
            'confirmDeleteBtn'
        );

        button.disabled = true;

        try {

            await request(

                `${API}/${deleteId}`,

                { method: 'DELETE' },

                false

            );

            deleteModal.hide();

            showAlert(

                'Product deleted successfully.',

                'success'

            );

            deleteId = null;

            try {

                await refreshView();

            } catch (error) {

                showAlert(

                    'Product deleted, but refresh failed: ' +
                    error.message,

                    'warning'

                );

            }

        } catch (error) {

            showAlert(error.message, 'danger');

        } finally {

            button.disabled = false;

        }

    });


// ========================================
// PRODUCT NAME VALIDATION
// ========================================

function validProductName(value) {

    return /^[A-Za-z0-9 ]+$/.test(value)

        && /[A-Za-z]/.test(value)

        && value.trim().length <= 100;

}

productNameInput.addEventListener('input', () => {

    const original = productNameInput.value;

    const cleaned = original.replace(

        /[^A-Za-z0-9 ]/g,

        ''

    );

    if (original !== cleaned) {

        const pos = productNameInput.selectionStart;

        const removed = original.slice(0, pos).length -

            original.slice(0, pos)

                .replace(/[^A-Za-z0-9 ]/g, '').length;

        productNameInput.value = cleaned;

        productNameInput.setSelectionRange(

            pos - removed,

            pos - removed

        );

    }

    const rule = document.getElementById('nameRule');

    const valid = validProductName(cleaned);

    productNameInput.setCustomValidity(

        valid || !cleaned

            ? ''

            : 'Enter a product name containing at least one letter.'

    );

    rule.textContent = original !== cleaned

        ? 'Special characters are not allowed.'

        : (!valid && cleaned

            ? 'Include at least one letter.'

            : 'Letters, numbers and spaces only. No special characters.');

    rule.classList.toggle(

        'invalid-name',

        original !== cleaned || (!valid && !!cleaned)

    );

    suggestModels();

});


// ========================================
// AUTOMATIC PRODUCT DETAILS
// ========================================

function clearSuggestions() {

    suggestions.replaceChildren();

    suggestions.hidden = true;

}

function norm(value) {

    return String(value ?? '')

        .toLowerCase()

        .trim()

        .replace(/\s+/g, ' ');

}

async function refreshCatalog() {

    try {

        catalog = await request(API);

        catalogReady = true;

        if (

            !productIdInput.value &&

            productNameInput.value

        ) {

            suggestModels();

        }

    } catch (error) {

        catalogReady = false;

        hint.textContent =

            'Could not refresh inventory suggestions: ' +
            error.message;

    }

}

function clearAutoFields() {

    for (const [key, value] of Object.entries(autoValues)) {

        const element = document.getElementById(key);

        if (element.value === value) {

            element.value = '';

        }

    }

    autoValues = {};

    autoMatch = null;

}

function fillModel(product, selected = false) {

    if (productIdInput.value) return;

    const defaults = presets[norm(product.productName)] || [];

    const usedDefaults = [

        'ram',

        'storage',

        'processor'

    ].some((key, index) =>

        !product[key] && defaults[index]

    );

    if (selected) {

        productNameInput.value = product.productName;

        productNameInput.setCustomValidity('');

    }

    const values = {

        brand: product.brand,

        category: product.category,

        price: product.price,

        quantity: product.quantity,

        description: product.description,

        ram: product.ram || defaults[0],

        storage: product.storage || defaults[1],

        processor: product.processor || defaults[2]

    };

    for (const [key, value] of Object.entries(values)) {

        const element = document.getElementById(key);

        element.value = value ?? '';

        autoValues[key] = element.value;

    }

    autoMatch = {

        query: norm(productNameInput.value),

        product: product

    };

    clearSuggestions();

    hint.textContent =

        'Auto-filled: ' + product.productName + '. ' +

        (usedDefaults

            ? 'Sample specifications supplied where missing. '

            : ''

        ) +

        'All fields are editable; verify before saving.';

}

function suggestModels() {

    clearSuggestions();

    if (productIdInput.value) return;

    const q = norm(productNameInput.value);

    if (autoMatch && autoMatch.query === q) return;

    if (q.length < 2) {

        clearAutoFields();

        hint.textContent =

            'Type a laptop model to automatically fill its details.';

        return;
    }

    const matching = catalog

        .filter(p => validProductName(p.productName))

        .filter(p =>

            norm(p.productName).includes(q)

            ||

            q.split(' ').every(

                word => norm(p.productName).includes(word)

            )

        );

    const distinct = [

        ...new Map(

            matching.map(p => [

                norm(p.productName),

                p

            ])

        ).values()

    ];

    const exact = distinct.find(

        p => norm(p.productName) === q

    );

    // Fill automatically without Enter or Tab
    if (exact || distinct.length === 1) {

        fillModel(exact || distinct[0]);

        return;
    }

    clearAutoFields();

    if (!distinct.length) {

        hint.textContent = catalogReady

            ? 'No matching inventory model. Enter details manually.'

            : 'Loading inventory suggestions...';

        return;

    }

    hint.textContent =

        'Keep typing to identify one model, or optionally select a match.';

    for (const product of distinct.slice(0, 8)) {

        const button = document.createElement('button');

        button.type = 'button';

        button.className = 'model-option';

        button.textContent =

            product.productName + ' · ' + product.brand;

        button.addEventListener('click', () => {

            fillModel(product, true);

        });

        suggestions.append(button);

    }

    suggestions.hidden = false;

}

document.getElementById('productModal')
    .addEventListener('hidden.bs.modal', clearSuggestions);


// ========================================
// RESET PRODUCT FORM
// ========================================

function resetForm() {

    form.reset();

    productNameInput.setCustomValidity('');

    document.getElementById('nameRule').textContent =

        'Letters, numbers and spaces only. No special characters.';

    document.getElementById('nameRule')
        .classList.remove('invalid-name');

    autoMatch = null;

    autoValues = {};

    productIdInput.value = '';

    formTitle.textContent = 'Add Product';

    saveBtn.textContent = 'Save Product';

    clearSuggestions();

    hint.textContent =

        'Type a laptop model to find matching inventory records.';

    document.getElementById('formAlert')
        .innerHTML = '';

}


// ========================================
// REST API REQUEST
// ========================================

async function request(

    url,

    options = {},

    expectJson = true

) {

    const response = await fetch(url, {

        cache: 'no-store',

        ...options

    });

    if (!response.ok) {

        let message =

            `Request failed (${response.status})`;

        try {

            const error = await response.json();

            if (error.validationErrors) {

                message = Object.values(

                    error.validationErrors

                ).join(' | ');

            } else if (error.message) {

                message = error.message;

            }

        } catch (_) {

            // Keep default error message

        }

        throw new Error(message);

    }

    if (

        !expectJson ||

        response.status === 204

    ) {

        return null;

    }

    return response.json();

}


// ========================================
// ALERT MESSAGES
// ========================================

function showAlert(message, type) {

    const target = document

        .getElementById('productModal')

        .classList.contains('show')

        && type !== 'success'

            ? document.getElementById('formAlert')

            : alertBox;

    target.innerHTML = `

        <div class="alert alert-${type}
                    alert-dismissible fade show"
             role="alert">

            ${escapeHtml(message)}

            <button type="button"
                    class="btn-close"
                    data-bs-dismiss="alert"
                    aria-label="Close">

            </button>

        </div>

    `;

}


// ========================================
// STOCK BADGE
// ========================================

function stockBadge(lowStock) {

    return lowStock

        ? '<span class="badge text-bg-danger">Low Stock</span>'

        : '<span class="badge text-bg-success">In Stock</span>';

}


// ========================================
// CURRENCY FORMAT
// ========================================

function money(value) {

    return Number(value).toLocaleString('en-IN', {

        style: 'currency',

        currency: 'INR'

    });

}


// ========================================
// HTML SECURITY
// ========================================

function escapeHtml(value) {

    return String(value ?? '')

        .replaceAll('&', '&amp;')

        .replaceAll('<', '&lt;')

        .replaceAll('>', '&gt;')

        .replaceAll('"', '&quot;')

        .replaceAll("'", '&#039;');

}
