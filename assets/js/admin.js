const productList = document.querySelector('#productForm');
const tableBody = document.querySelector('#productTableBody');

function displayProducts() {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    tableBody.innerHTML = '';
    products.forEach((product) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.name}</td>
            <td>${product.price}</td>
            <td>${product.category}</td>
            <td><img src="${product.image}" alt="${product.name}" width = "100"></td>
            <td>
            <button onclick="editProduct(${product.id})">Edit</button>
                <button onclick="deleteProduct(${product.id})" class="de">Delete</button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}
const productForm = document.querySelector('#productForm');
productForm.addEventListener('submit',  (e) => {
    e.preventDefault();
    let products = JSON.parse(localStorage.getItem('products')) || [];
    const editId = productForm.dataset.editId;
    if (editId) {
        products = products.map(product => {
            if (product.id == editId) {
                return {
                    id: Number(editId),
                    name: document.querySelector('#productName').value,
                    price: Number(document.querySelector('#productPrice').value),
                    category: document.querySelector('#productCategory').value,
                image: document.querySelector('#productImage').value
            };
        }
        return product;
    });
        delete productForm.dataset.editId;
        productForm.querySelector('button[type="submit"]').textContent = 'add product';
    } else {
        products.push({
            id: Date.now(),
            name: document.querySelector('#productName').value,
            price: Number(document.querySelector('#productPrice').value),
            category: document.querySelector('#productCategory').value,
            image: document.querySelector('#productImage').value
        });
    }
    localStorage.setItem('products', JSON.stringify(products));
    productForm.reset();
    displayProducts();
});
function deleteProduct(id) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const updatedProducts = products.filter(product => product.id !== id);
    localStorage.setItem('products', JSON.stringify(updatedProducts));
    displayProducts();
}
displayProducts();
function editProduct(id) {
    const products = JSON.parse(localStorage.getItem('products')) || [];
    const product = products.find(product => product.id === id);
    if (product) {
        document.querySelector('#productName').value = product.name;
        document.querySelector('#productPrice').value = product.price;
        document.querySelector('#productCategory').value = product.category;
        document.querySelector('#productImage').value = product.image;
        productForm.dataset.editId = id;
        productForm.querySelector('button[type="submit"]').textContent = 'تحديث المنتج';
    }
}