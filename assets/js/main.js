function displayProductsOnStore() {
    const storeContainer = document.querySelector('#storeContainer');
    const products = JSON.parse(localStorage.getItem('products')) || [];
    storeContainer.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <span class="category">${product.category}</span>
            <div class="price">$${product.price.toFixed(2)}</div>
            <button class="buy-button">Buy</button>
        `;
        storeContainer.appendChild(productCard);
    });
}
document.addEventListener('DOMContentLoaded', displayProductsOnStore);
function sortAndFilter() {
    let products = JSON.parse(localStorage.getItem('products')) || [];
    const searchTerm = document.querySelector('#searchInput').value.toLowerCase();
    const categoryValue = document.querySelector('#categoryFilter').value;
    const sortValue = document.querySelector('#sortOrder').value;
    products = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm)
    );
    if (categoryValue !== 'all') {
        products = products.filter(product => product.category === categoryValue);
    }
    if (sortValue === 'lowToHigh') {
        products.sort((a, b) => Number (a.price) - Number(b.price));
    } else if (sortValue === 'highToLow') {
        products.sort((a,b) => Number(b.price) - Number(a.price));
    }
    renderProducts(products);
}
function renderProducts(filteredProducts) {
    const storeContainer = document.querySelector('#storeContainer');
    storeContainer.innerHTML = '';
    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <span class="category">${product.category}</span>
            <div class="price">$${product.price.toFixed(2)}</div>
            <button class="buy-button">Buy</button>
        `;
        storeContainer.appendChild(productCard);
    });
}