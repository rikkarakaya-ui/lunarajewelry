/**
 * LUNARA JEWELRY - E-Ticaret İşlevsellik Scripti
 */

// 1. ÜRÜN VERİ VERİTABANI (MOCK DATA)
const products = [
    {
        id: 1,
        name: "Aethelgard Pırlanta Kolye",
        category: "kolye",
        price: 14250,
        oldPrice: 17500,
        rating: 4.9,
        discount: "%18 İNDİRİM",
        image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Aura 18K Altın Tektaş Yüzük",
        category: "yuzuk",
        price: 9800,
        oldPrice: null,
        rating: 5.0,
        discount: null,
        image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Solstice Yakut İşlemeli Bileklik",
        category: "bileklik",
        price: 12100,
        oldPrice: 15000,
        rating: 4.8,
        discount: "%19 İNDİRİM",
        image: "https://images.unsplash.com/photo-1611591475140-be38b638e308?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "Celeste İnci Detaylı Küpe",
        category: "kupe",
        price: 6450,
        oldPrice: null,
        rating: 4.7,
        discount: null,
        image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Elysian Pırlanta Baget Yüzük",
        category: "yuzuk",
        price: 18900,
        oldPrice: 22000,
        rating: 5.0,
        discount: "%14 İNDİRİM",
        image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Helios Altın Zirve Kolye",
        category: "kolye",
        price: 8750,
        oldPrice: null,
        rating: 4.9,
        discount: null,
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Lumina Safir Sallantılı Küpe",
        category: "kupe",
        price: 11300,
        oldPrice: null,
        rating: 4.8,
        discount: null,
        image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "Seraphina Kelepçe Bileklik",
        category: "bileklik",
        price: 16500,
        oldPrice: 19800,
        rating: 5.0,
        discount: "%16 İNDİRİM",
        image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=800&q=80"
    }
];

// 2. STATE (DURUM YÖNETİMİ)
let cart = [];
let wishlist = new Set();

// 3. DOM ELEMANLARI
const productGrid = document.getElementById('productGrid');
const cartToggleBtn = document.getElementById('cartToggleBtn');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartCount = document.getElementById('cartCount');
const cartDrawerCount = document.getElementById('cartDrawerCount');
const cartBody = document.getElementById('cartBody');
const cartSubtotal = document.getElementById('cartSubtotal');
const wishlistCount = document.getElementById('wishlistCount');
const wishlistBtn = document.getElementById('wishlistBtn');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
const toast = document.getElementById('toast');

// 4. UYGULAMA BAŞLATICI
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    setupEventListeners();
    startCountdown();
});

// 5. ÜRÜNLERİ EKRANA BASMA
function renderProducts(items) {
    if (!productGrid) return;
    productGrid.innerHTML = '';

    items.forEach(product => {
        const isWishlisted = wishlist.has(product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image-wrapper">
                ${product.discount ? `<span class="discount-badge">${product.discount}</span>` : ''}
                <button class="wishlist-toggle ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id})" aria-label="Favorilere Ekle">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWishlisted ? '#e74c3c' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </button>
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
            </div>
            <div class="product-details">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <div class="product-rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    <span class="rating-score">(${product.rating})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">${formatCurrency(product.price)}</span>
                    ${product.oldPrice ? `<span class="old-price">${formatCurrency(product.oldPrice)}</span>` : ''}
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Sepete Ekle</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// 6. FİLTRELEME İŞLEVİ
function filterCategory(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        if (btn.dataset.filter === category) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// Filter butonlarına event ekleme
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const filter = e.target.dataset.filter;
        filterCategory(filter);
    });
});

// 7. SEPET İŞLEMLERİ
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    showToast(`"${product.name}" sepetinize eklendi.`);
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function changeQuantity(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {
    // Toplam Adet
    const totalCount = cart.reduce((sum, item) => sum += item.quantity, 0);
    cartCount.textContent = totalCount;
    cartDrawerCount.textContent = totalCount;

    // İçerik Oluşturma
    if (cart.length === 0) {
        cartBody.innerHTML = '<p class="empty-cart-msg">Sepetinizde henüz ürün bulunmamaktadır.</p>';
        cartSubtotal.textContent = formatCurrency(0);
        return;
    }

    cartBody.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const cartItemEl = document.createElement('div');
        cartItemEl.className = 'cart-item';
        cartItemEl.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-img">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${formatCurrency(item.price)}</div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                    <button class="remove-item-btn" onclick="removeFromCart(${item.id})">Kaldır</button>
                </div>
            </div>
        `;
        cartBody.appendChild(cartItemEl);
    });

    cartSubtotal.textContent = formatCurrency(subtotal);
}

// 8. FAVORİ (WISHLIST) İŞLEMLERİ
function toggleWishlist(productId) {
    if (wishlist.has(productId)) {
        wishlist.delete(productId);
        showToast('Ürün favorilerinizden çıkarıldı.');
    } else {
        wishlist.add(productId);
        showToast('Ürün favorilerinize eklendi.');
    }
    wishlistCount.textContent = wishlist.size;

    // Ekranı güncelle
    const activeFilter = document.querySelector('.filter-btn.active')?.dataset.filter || 'all';
    filterCategory(activeFilter);
}

// 9. SEPET ÇEKMECESİ AÇ/KAPA
function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// 10. YARDIMCI FONKSİYONLAR
function formatCurrency(amount) {
    return new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' }).format(amount);
}

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

function checkout() {
    if (cart.length === 0) {
        showToast('Sepetiniz boş. Lütfen ürün ekleyin.');
        return;
    }
    alert('Ödeme sayfasına yönlendiriliyorsunuz. Toplam Tutarsınız: ' + cartSubtotal.textContent);
    cart = [];
    updateCartUI();
    closeCart();
}

// 11. DİĞER EVENT LISTENERS
function setupEventListeners() {
    cartToggleBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Mobil Menü Toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // İletişim Formu Yönetimi
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Mesajınız başarıyla iletildi. En kısa sürede dönüş yapacağız.');
            contactForm.reset();
        });
    }

    // Bülten Formu Yönetimi
    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('E-bülten kaydınız başarıyla tamamlandı.');
            newsletterForm.reset();
        });
    }

    // Arama Butonu Tıklaması
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = prompt('Aramak istediğiniz takı adını veya koleksiyonu yazınız:');
            if (query) {
                const searchResults = products.filter(p => 
                    p.name.toLowerCase().includes(query.toLowerCase()) || 
                    p.category.toLowerCase().includes(query.toLowerCase())
                );
                renderProducts(searchResults);
                showToast(`"${query}" için ${searchResults.length} sonuç bulundu.`);
            }
        });
    }
}

// 12. KAMPANYA GERİ SAYIM SAYACI
function startCountdown() {
    let days = 2, hours = 14, minutes = 38, seconds = 45;
    
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');

    if (!daysEl) return;

    setInterval(() => {
        seconds--;
        if (seconds < 0) {
            seconds = 59;
            minutes--;
            if (minutes < 0) {
                minutes = 59;
                hours--;
                if (hours < 0) {
                    hours = 23;
                    days--;
                }
            }
        }

        daysEl.textContent = days < 10 ? '0' + days : days;
        hoursEl.textContent = hours < 10 ? '0' + hours : hours;
        minutesEl.textContent = minutes < 10 ? '0' + minutes : minutes;
        secondsEl.textContent = seconds < 10 ? '0' + seconds : seconds;
    }, 1000);
}
/* ==========================================================================
   THREE.JS 3D MÜCEVHER & PARILTI MOTORU
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initHero3DScene();
    init3DCardsTilt();
    initGoldCursorSparkles();
});

// 1. Hero Bölümü 3D Altın Yüzük ve Pırlanta Sahneleri
function initHero3DScene() {
    const container = document.getElementById('hero-3d-container');
    if (!container || typeof THREE === 'undefined') return;

    // Sahne, Kamera ve Render Motoru
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Işıklandırma (Altın ve Pırlanta Yansımaları İçin)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const mainGoldLight = new THREE.PointLight(0xffdf80, 2, 50);
    mainGoldLight.position.set(5, 5, 5);
    scene.add(mainGoldLight);

    const crystalLight = new THREE.PointLight(0xffffff, 2.5, 50);
    crystalLight.position.set(-5, -3, 5);
    scene.add(crystalLight);

    // 3D Grup (Tüm Takı Objeleri)
    const jewelryGroup = new THREE.Group();

    // 3D Altın Yüzük Gövdesi (Torus Geometry)
    const ringGeometry = new THREE.TorusGeometry(1.8, 0.18, 32, 100);
    const goldMaterial = new THREE.MeshStandardMaterial({
        color: 0xD4AF37,
        metalness: 0.92,
        roughness: 0.18,
        emissive: 0x332200,
        emissiveIntensity: 0.2
    });
    const ringMesh = new THREE.Mesh(ringGeometry, goldMaterial);
    jewelryGroup.add(ringMesh);

    // 3D Pırlanta / Kristal Taş (Octahedron Geometry)
    const gemGeometry = new THREE.OctahedronGeometry(0.55, 2);
    const gemMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.05,
        transmission: 0.9,
        transparent: true,
        opacity: 0.95,
        reflectivity: 1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
    });
    const gemMesh = new THREE.Mesh(gemGeometry, gemMaterial);
    gemMesh.position.set(0, 1.85, 0);
    jewelryGroup.add(gemMesh);

    // Pırlanta Tırnağı / Yuvası
    const mountGeometry = new THREE.CylinderGeometry(0.2, 0.35, 0.3, 8);
    const mountMesh = new THREE.Mesh(mountGeometry, goldMaterial);
    mountMesh.position.set(0, 1.7, 0);
    jewelryGroup.add(mountMesh);

    // Yüzen Altın Tozları / Parçacıklar (Particles)
    const particlesCount = 60;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 12;
        positions[i + 1] = (Math.random() - 0.5) * 12;
        positions[i + 2] = (Math.random() - 0.5) * 8;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMaterial = new THREE.PointsMaterial({
        color: 0xF3E5AB,
        size: 0.06,
        transparent: true,
        opacity: 0.75
    });

    const particleSystem = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particleSystem);

    scene.add(jewelryGroup);

    // Başlangıç Açısı ve Konumlandırma
    jewelryGroup.rotation.x = 0.4;
    jewelryGroup.rotation.y = 0.3;
    jewelryGroup.position.set(2.2, 0, 0); // Sağ tarafta zarif duruş

    // Mobil Ekran Uyumluluğu
    if (window.innerWidth < 768) {
        jewelryGroup.position.set(0, -0.5, -2);
        jewelryGroup.scale.set(0.75, 0.75, 0.75);
    }

    // Fare Etkileşimi (Mouse Parallax)
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.8;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.8;
    });

    // Animasyon Döngüsü (Render Loop)
    function animate() {
        requestAnimationFrame(animate);

        // Yüzüğün Yavaş ve Sürekli Dönüşü
        jewelryGroup.rotation.y += 0.008;
        jewelryGroup.rotation.z += 0.002;

        // Fare Hareketine Göre Yumuşak Eğim (Smooth Lerp)
        targetX += (mouseX - targetX) * 0.05;
        targetY += (mouseY - targetY) * 0.05;

        jewelryGroup.rotation.x = 0.4 + targetY;
        jewelryGroup.rotation.y += targetX * 0.02;

        // Parçacıkların Yavaş Salınımı
        particleSystem.rotation.y -= 0.001;

        renderer.render(scene, camera);
    }

    animate();

    // Pencere Boyutu Değiştiğinde 3D Alanı Yeniden Boyutlandır
    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height);

        if (window.innerWidth < 768) {
            jewelryGroup.position.set(0, -0.5, -2);
            jewelryGroup.scale.set(0.75, 0.75, 0.75);
        } else {
            jewelryGroup.position.set(2.2, 0, 0);
            jewelryGroup.scale.set(1, 1, 1);
        }
    });
}

// 2. Ürün ve Kategori Kartlarına Interaktif 3D Eğim (Tilt) Efekti
function init3DCardsTilt() {
    const cards = document.querySelectorAll('.product-card, .category-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -8; // Maksimum 8 derece eğim
            const rotateY = ((x - centerX) / centerX) * 8;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });
}

// 3. Imza Altın Parıltı (Cursor Sparkle) Efekti
function initGoldCursorSparkles() {
    let lastSparkleTime = 0;

    window.addEventListener('mousemove', (e) => {
        const now = Date.now();
        // Saniyede sınırlı sayıda parçacık üreterek performansı koru
        if (now - lastSparkleTime > 70) {
            createSparkle(e.clientX, e.clientY);
            lastSparkleTime = now;
        }
    });

    function createSparkle(x, y) {
        const sparkle = document.createElement('div');
        sparkle.className = 'gold-sparkle';
        
        // Rastgele 10px civarında yayılma
        const offsetX = (Math.random() - 0.5) * 20;
        const offsetY = (Math.random() - 0.5) * 20;

        sparkle.style.left = `${x + offsetX}px`;
        sparkle.style.top = `${y + offsetY}px`;

        document.body.appendChild(sparkle);

        setTimeout(() => {
            sparkle.remove();
        }, 1200);
    }
}