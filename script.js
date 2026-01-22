let cart = [];
let isAdmin = localStorage.getItem('isAdmin') === 'true';

// --- MAHSULOTLARNI CHIQARISH ---
function renderProducts(category = 'all') {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;
    productsGrid.innerHTML = '';
    
    const filtered = category === 'all' ? products : products.filter(p => p.category === category);
    
    filtered.forEach((product) => {
        const card = document.createElement('div');
        card.className = 'product-card bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 flex flex-col h-full shadow-sm relative group hover:shadow-2xl transition-all duration-500';
        
        const deleteBtn = isAdmin ? `
            <button onclick="deleteProduct(${product.id})" class="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-md rounded-2xl text-red-500 hover:bg-red-500 hover:text-white transition-all shadow-xl flex items-center justify-center z-10 scale-0 group-hover:scale-100">
                <i class="fas fa-trash-alt"></i>
            </button>` : '';

        card.innerHTML = `
            <div class="h-64 overflow-hidden relative">
                <img src="${product.img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                ${deleteBtn}
            </div>
            <div class="p-8 flex flex-col flex-1">
                <span class="text-[11px] uppercase font-black text-red-500 tracking-[0.2em] mb-2">${product.category}</span>
                <h4 class="text-2xl font-extrabold mb-6 text-slate-800">${product.name}</h4>
                <div class="mt-auto flex justify-between items-center">
                    <span class="text-2xl font-black text-slate-900">${product.price.toLocaleString()} <small class="text-xs">so'm</small></span>
                    <button onclick="addToCart(${product.id})" class="w-14 h-14 bg-red-500 text-white rounded-2xl flex items-center justify-center hover:bg-slate-900 transition-all shadow-lg shadow-red-100">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
    
    document.getElementById('totalProdCount').textContent = `${products.length} ta`;
}

// --- ADMIN LOGIKASI ---
function loginAdmin() {
    const pass = prompt("Parol:");
    if (pass === "7777") {
        isAdmin = true;
        localStorage.setItem('isAdmin', 'true');
        checkAdminStatus();
        renderProducts();
    }
}

function logoutAdmin() {
    isAdmin = false;
    localStorage.setItem('isAdmin', 'false');
    checkAdminStatus();
    renderProducts();
}

function checkAdminStatus() {
    const section = document.getElementById('adminSection');
    if (isAdmin) section.classList.remove('hidden');
    else section.classList.add('hidden');
}

function addNewProduct() {
    const name = document.getElementById('adminName').value;
    const price = parseInt(document.getElementById('adminPrice').value);
    const img = document.getElementById('adminImg').value;
    const category = document.getElementById('adminCategory').value;

    if (name && price && img) {
        products.unshift({ id: Date.now(), category, name, price, img });
        renderProducts();
        document.getElementById('adminName').value = '';
        document.getElementById('adminPrice').value = '';
        document.getElementById('adminImg').value = '';
        alert("✅ Qo'shildi!");
    }
}

function deleteProduct(id) {
    if(confirm("O'chirilsinmi?")) {
        const idx = products.findIndex(p => p.id === id);
        products.splice(idx, 1);
        renderProducts();
    }
}

// --- SAVAT LOGIKASI ---
function addToCart(id) {
    const prod = products.find(p => p.id === id);
    const exist = cart.find(c => c.id === id);
    if (exist) exist.quantity++;
    else cart.push({ ...prod, quantity: 1 });
    updateCart();
    openCart();
}

function updateCart() {
    const list = document.getElementById('cartItemsList');
    list.innerHTML = cart.length === 0 ? '<div class="text-center py-10 opacity-30">Savat bo\'sh</div>' : '';
    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'flex gap-4 items-center bg-slate-50 p-4 rounded-3xl border border-slate-100';
        div.innerHTML = `
            <img src="${item.img}" class="w-20 h-20 rounded-2xl object-cover shadow-md">
            <div class="flex-1">
                <h5 class="font-bold text-slate-800">${item.name}</h5>
                <p class="text-red-500 font-black">${item.price.toLocaleString()} so'm</p>
                <div class="flex items-center gap-3 mt-3">
                    <button onclick="changeQty(${item.id}, -1)" class="w-8 h-8 bg-white rounded-xl shadow-sm border border-slate-100">-</button>
                    <span class="font-bold">${item.quantity}</span>
                    <button onclick="changeQty(${item.id}, 1)" class="w-8 h-8 bg-white rounded-xl shadow-sm border border-slate-100">+</button>
                </div>
            </div>
        `;
        list.appendChild(div);
    });
    const total = cart.reduce((s, i) => s + (i.price * i.quantity), 0);
    document.getElementById('totalPrice').textContent = `${total.toLocaleString()} so'm`;
    document.getElementById('cartCount').textContent = cart.reduce((s, i) => s + i.quantity, 0);
}

function changeQty(id, d) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += d;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== id);
        updateCart();
    }
}

// --- SIDEBAR VA EVENTLAR ---
function openCart() {
    document.getElementById('cartSidebar').classList.remove('invisible');
    document.getElementById('cartOverlay').style.opacity = '1';
    document.getElementById('cartContent').style.transform = 'translateX(0)';
}

function closeCart() {
    document.getElementById('cartOverlay').style.opacity = '0';
    document.getElementById('cartContent').style.transform = 'translateX(100%)';
    setTimeout(() => document.getElementById('cartSidebar').classList.add('invisible'), 300);
}

document.getElementById('cartToggle').onclick = openCart;
document.getElementById('closeCart').onclick = closeCart;
document.getElementById('cartOverlay').onclick = closeCart;

document.querySelectorAll('.category-btn').forEach(btn => {
    btn.onclick = () => {
        document.querySelector('.category-btn.active').classList.remove('active');
        btn.classList.add('active');
        renderProducts(btn.dataset.category);
    };
});

document.getElementById('checkoutBtn').onclick = () => {
    if(cart.length === 0) return alert("Savat bo'sh!");
    let msg = "🚀 *Yangi Buyurtma:* \n\n";
    cart.forEach(i => msg += `• ${i.name} (${i.quantity} dona)\n`);
    msg += `\n💰 *Jami:* ${document.getElementById('totalPrice').textContent}`;
    window.open(`https://wa.me/998930048811?text=${encodeURIComponent(msg)}`);
};

// Start
checkAdminStatus();
renderProducts();