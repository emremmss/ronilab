/**
 * Data Manager - Ronilab
 * Veri okuma, yazma ve yönetim fonksiyonları
 * LocalStorage tabanlı basit veri yönetimi
 */

const STORAGE_KEYS = {
  PRODUCTS: 'ronilab_products',
  ORDERS: 'ronilab_orders',
  AUTH: 'ronilab_auth_token'
};

// ============================================
// 1. OKUMA İŞLEMLERİ
// ============================================

/**
 * Tüm ürünleri getir
 * @returns {Array} Ürün listesi
 */
export const getProducts = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Ürünler yüklenirken hata:', error);
    return [];
  }
};

/**
 * ID'ye göre ürün getir
 * @param {string} id - Ürün ID
 * @returns {Object|null} Ürün objesi veya null
 */
export const getProductById = (id) => {
  try {
    const products = getProducts();
    return products.find(p => p.id === id) || null;
  } catch (error) {
    console.error('Ürün bulunamadı:', error);
    return null;
  }
};

/**
 * Tüm siparişleri getir
 * @returns {Array} Sipariş listesi
 */
export const getOrders = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Siparişler yüklenirken hata:', error);
    return [];
  }
};

/**
 * ID'ye göre sipariş getir
 * @param {string} id - Sipariş ID
 * @returns {Object|null} Sipariş objesi veya null
 */
export const getOrderById = (id) => {
  try {
    const orders = getOrders();
    return orders.find(o => o.id === id) || null;
  } catch (error) {
    console.error('Sipariş bulunamadı:', error);
    return null;
  }
};

// ============================================
// 2. YAZMA İŞLEMLERİ
// ============================================

/**
 * Ürün kaydet veya güncelle
 * @param {Object} product - Ürün objesi
 * @returns {boolean} Başarı durumu
 */
export const saveProduct = (product) => {
  try {
    const products = getProducts();
    
    // ID yoksa yeni oluştur
    if (!product.id) {
      product.id = generateId();
      product.createdAt = new Date().toISOString();
      products.push(product);
    } else {
      // Mevcut ürünü güncelle
      const index = products.findIndex(p => p.id === product.id);
      if (index !== -1) {
        products[index] = { ...products[index], ...product };
      } else {
        products.push(product);
      }
    }
    
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    console.log('Ürün kaydedildi:', product.id);
    return true;
  } catch (error) {
    console.error('Ürün kaydedilemedi:', error);
    return false;
  }
};

/**
 * Ürün sil
 * @param {string} id - Ürün ID
 * @returns {boolean} Başarı durumu
 */
export const deleteProduct = (id) => {
  try {
    const products = getProducts();
    const filtered = products.filter(p => p.id !== id);
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(filtered));
    console.log('Ürün silindi:', id);
    return true;
  } catch (error) {
    console.error('Ürün silinemedi:', error);
    return false;
  }
};

/**
 * Sipariş kaydet
 * @param {Object} order - Sipariş objesi
 * @returns {Object|null} Kaydedilen sipariş veya null
 */
export const saveOrder = (order) => {
  try {
    const orders = getOrders();
    
    // Yeni sipariş için ID ve tarih oluştur
    if (!order.id) {
      order.id = generateId();
      order.orderNumber = generateOrderNumber();
      order.orderDate = new Date().toISOString();
      order.status = 'pending';
    }
    
    orders.push(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    console.log('Sipariş kaydedildi:', order.orderNumber);
    return order;
  } catch (error) {
    console.error('Sipariş kaydedilemedi:', error);
    return null;
  }
};

/**
 * Sipariş durumunu güncelle
 * @param {string} orderId - Sipariş ID
 * @param {string} newStatus - Yeni durum (pending, in-progress, completed, cancelled)
 * @returns {boolean} Başarı durumu
 */
export const updateOrderStatus = (orderId, newStatus) => {
  try {
    const orders = getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index !== -1) {
      orders[index].status = newStatus;
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      console.log('Sipariş durumu güncellendi:', orderId, newStatus);
      return true;
    }
    return false;
  } catch (error) {
    console.error('Sipariş durumu güncellenemedi:', error);
    return false;
  }
};

/**
 * Sipariş admin notu güncelle
 * @param {string} orderId - Sipariş ID
 * @param {string} note - Admin notu
 * @returns {boolean} Başarı durumu
 */
export const updateOrderNotes = (orderId, note) => {
  try {
    const orders = getOrders();
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index !== -1) {
      orders[index].adminNotes = note;
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
      return true;
    }
    return false;
  } catch (error) {
    console.error('Sipariş notu güncellenemedi:', error);
    return false;
  }
};

// ============================================
// 3. FİLTRELEME VE ARAMA
// ============================================

/**
 * Ürünleri filtrele
 * @param {Array} products - Ürün listesi
 * @param {Object} filters - Filtre kriterleri
 * @returns {Array} Filtrelenmiş ürünler
 */
export const filterProducts = (products, filters) => {
  let filtered = [...products];
  
  // Kategori filtresi
  if (filters.category && filters.category !== 'all') {
    filtered = filtered.filter(p => p.category === filters.category);
  }
  
  // Fiyat aralığı
  if (filters.minPrice !== undefined) {
    filtered = filtered.filter(p => p.price >= filters.minPrice);
  }
  if (filters.maxPrice !== undefined) {
    filtered = filtered.filter(p => p.price <= filters.maxPrice);
  }
  
  // Malzeme filtresi
  if (filters.materials && filters.materials.length > 0) {
    filtered = filtered.filter(p => filters.materials.includes(p.material));
  }
  
  // Teknoloji filtresi
  if (filters.technologies && filters.technologies.length > 0) {
    filtered = filtered.filter(p => filters.technologies.includes(p.technology));
  }
  
  // Stok durumu
  if (filters.stock && filters.stock !== 'all') {
    filtered = filtered.filter(p => p.stock === filters.stock);
  }
  
  return filtered;
};

/**
 * Ürün ara
 * @param {Array} products - Ürün listesi
 * @param {string} searchTerm - Arama terimi
 * @returns {Array} Arama sonuçları
 */
export const searchProducts = (products, searchTerm) => {
  if (!searchTerm || searchTerm.trim() === '') {
    return products;
  }
  
  const term = searchTerm.toLowerCase().trim();
  
  return products.filter(p => 
    p.name.toLowerCase().includes(term) ||
    p.description.toLowerCase().includes(term) ||
    p.category.toLowerCase().includes(term) ||
    p.material.toLowerCase().includes(term)
  );
};

/**
 * Siparişleri filtrele
 * @param {Array} orders - Sipariş listesi
 * @param {string} status - Durum filtresi
 * @param {Object} dateRange - Tarih aralığı {start, end}
 * @returns {Array} Filtrelenmiş siparişler
 */
export const filterOrders = (orders, status = 'all', dateRange = null) => {
  let filtered = [...orders];
  
  // Durum filtresi
  if (status && status !== 'all') {
    filtered = filtered.filter(o => o.status === status);
  }
  
  // Tarih aralığı filtresi
  if (dateRange && dateRange.start) {
    const startDate = new Date(dateRange.start);
    filtered = filtered.filter(o => new Date(o.orderDate) >= startDate);
  }
  if (dateRange && dateRange.end) {
    const endDate = new Date(dateRange.end);
    filtered = filtered.filter(o => new Date(o.orderDate) <= endDate);
  }
  
  return filtered;
};

/**
 * Sipariş ara
 * @param {Array} orders - Sipariş listesi
 * @param {string} searchTerm - Arama terimi
 * @returns {Array} Arama sonuçları
 */
export const searchOrders = (orders, searchTerm) => {
  if (!searchTerm || searchTerm.trim() === '') {
    return orders;
  }
  
  const term = searchTerm.toLowerCase().trim();
  
  return orders.filter(o => 
    o.orderNumber.toLowerCase().includes(term) ||
    o.customerName.toLowerCase().includes(term) ||
    o.email.toLowerCase().includes(term) ||
    o.phone.includes(term)
  );
};

// ============================================
// 4. İSTATİSTİKLER
// ============================================

/**
 * Dashboard istatistiklerini getir
 * @returns {Object} İstatistik verileri
 */
export const getStatistics = () => {
  try {
    const products = getProducts();
    const orders = getOrders();
    
    // Bu ay için tarih hesapla
    const now = new Date();
    const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    
    // Bu ay siparişleri
    const thisMonthOrders = orders.filter(o => 
      new Date(o.orderDate) >= firstDayOfMonth
    );
    
    // Bu ay geliri
    const monthlyRevenue = thisMonthOrders
      .filter(o => o.status !== 'cancelled')
      .reduce((sum, o) => sum + o.totalAmount, 0);
    
    return {
      totalProducts: products.length,
      totalOrders: orders.length,
      pendingOrders: orders.filter(o => o.status === 'pending').length,
      inProgressOrders: orders.filter(o => o.status === 'in-progress').length,
      completedOrders: orders.filter(o => o.status === 'completed').length,
      monthlyRevenue: monthlyRevenue,
      outOfStockProducts: products.filter(p => p.stock === 'out-of-stock'),
      recentOrders: orders
        .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
        .slice(0, 5)
    };
  } catch (error) {
    console.error('İstatistikler hesaplanamadı:', error);
    return {
      totalProducts: 0,
      totalOrders: 0,
      pendingOrders: 0,
      monthlyRevenue: 0,
      outOfStockProducts: [],
      recentOrders: []
    };
  }
};

// ============================================
// 5. EXPORT / IMPORT
// ============================================

/**
 * JSON verisini CSV'ye çevir
 * @param {Array} data - Veri dizisi
 * @param {string} type - Veri tipi ('products' veya 'orders')
 * @returns {string} CSV string
 */
export const exportToCSV = (data, type) => {
  try {
    if (!data || data.length === 0) {
      throw new Error('Dışa aktarılacak veri yok');
    }
    
    let headers, rows;
    
    if (type === 'products') {
      headers = ['ID', 'Ad', 'Kategori', 'Fiyat', 'Malzeme', 'Teknoloji', 'Stok', 'Oluşturma Tarihi'];
      rows = data.map(p => [
        p.id,
        p.name,
        p.category,
        p.price,
        p.material,
        p.technology,
        p.stock,
        p.createdAt
      ]);
    } else if (type === 'orders') {
      headers = ['Sipariş No', 'Tarih', 'Müşteri', 'Email', 'Telefon', 'Toplam', 'Durum'];
      rows = data.map(o => [
        o.orderNumber,
        new Date(o.orderDate).toLocaleDateString('tr-TR'),
        o.customerName,
        o.email,
        o.phone,
        o.totalAmount,
        o.status
      ]);
    }
    
    const csv = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');
    
    return csv;
  } catch (error) {
    console.error('CSV oluşturulamadı:', error);
    return null;
  }
};

/**
 * CSV'den veri import et
 * @param {string} csvString - CSV içeriği
 * @param {string} type - Veri tipi
 * @returns {Array} Parse edilmiş veri
 */
export const importFromCSV = (csvString, type) => {
  try {
    const lines = csvString.split('\n');
    const headers = lines[0].split(',');
    const data = [];
    
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === '') continue;
      
      const values = lines[i].match(/(".*?"|[^,]+)(?=\s*,|\s*$)/g);
      const obj = {};
      
      headers.forEach((header, index) => {
        obj[header.trim()] = values[index]?.replace(/"/g, '').trim();
      });
      
      data.push(obj);
    }
    
    console.log(`${data.length} satır import edildi`);
    return data;
  } catch (error) {
    console.error('CSV parse edilemedi:', error);
    return [];
  }
};

/**
 * CSV dosyasını indir
 * @param {string} csv - CSV içeriği
 * @param {string} filename - Dosya adı
 */
export const downloadCSV = (csv, filename) => {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// ============================================
// 6. ID GENERATION
// ============================================

/**
 * Benzersiz ID oluştur
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `ronilab_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Sipariş numarası oluştur
 * @returns {string} Sipariş numarası (#12345 formatında)
 */
export const generateOrderNumber = () => {
  const orders = getOrders();
  const lastNumber = orders.length > 0 
    ? Math.max(...orders.map(o => parseInt(o.orderNumber.replace('#', '')))) 
    : 12344;
  return `#${lastNumber + 1}`;
};

// ============================================
// 7. FORMAT FONKSİYONLARI
// ============================================

/**
 * Fiyatı Türk Lirası formatında göster
 * @param {number} price - Fiyat
 * @returns {string} Formatlanmış fiyat
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('tr-TR', {
    style: 'currency',
    currency: 'TRY',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

/**
 * Tarihi Türkçe formatla
 * @param {string} date - ISO tarih string
 * @returns {string} Formatlanmış tarih
 */
export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('tr-TR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

/**
 * Kısa tarih formatı
 * @param {string} date - ISO tarih string
 * @returns {string} Kısa tarih
 */
export const formatShortDate = (date) => {
  return new Date(date).toLocaleDateString('tr-TR');
};

// ============================================
// 8. VALİDASYON
// ============================================

/**
 * Email validasyonu
 * @param {string} email - Email adresi
 * @returns {boolean} Geçerli mi?
 */
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

/**
 * Türkiye telefon numarası validasyonu
 * @param {string} phone - Telefon numarası
 * @returns {boolean} Geçerli mi?
 */
export const validatePhone = (phone) => {
  // +90 5XX XXX XX XX formatı
  const regex = /^(\+90|0)?5\d{9}$/;
  const cleaned = phone.replace(/\s/g, '');
  return regex.test(cleaned);
};

/**
 * Ürün verisi validasyonu
 * @param {Object} product - Ürün objesi
 * @returns {Object} {valid: boolean, errors: array}
 */
export const validateProductData = (product) => {
  const errors = [];
  
  if (!product.name || product.name.trim() === '') {
    errors.push('Ürün adı gerekli');
  }
  
  if (!product.category) {
    errors.push('Kategori seçilmeli');
  }
  
  if (!product.price || product.price <= 0) {
    errors.push('Geçerli bir fiyat girilmeli');
  }
  
  if (!product.technology) {
    errors.push('Baskı teknolojisi seçilmeli');
  }
  
  if (!product.material) {
    errors.push('Malzeme seçilmeli');
  }
  
  if (!product.stock) {
    errors.push('Stok durumu seçilmeli');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

/**
 * Sipariş verisi validasyonu
 * @param {Object} order - Sipariş objesi
 * @returns {Object} {valid: boolean, errors: array}
 */
export const validateOrderData = (order) => {
  const errors = [];
  
  if (!order.customerName || order.customerName.trim() === '') {
    errors.push('Müşteri adı gerekli');
  }
  
  if (!order.email || !validateEmail(order.email)) {
    errors.push('Geçerli bir email adresi girilmeli');
  }
  
  if (!order.phone || !validatePhone(order.phone)) {
    errors.push('Geçerli bir telefon numarası girilmeli');
  }
  
  if (!order.address || !order.address.city || !order.address.district) {
    errors.push('Tam adres bilgisi gerekli');
  }
  
  if (!order.items || order.items.length === 0) {
    errors.push('En az bir ürün seçilmeli');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
};

// ============================================
// 9. AUTHENTICATION
// ============================================

/**
 * Admin girişi kontrol et
 * @param {string} email - Email
 * @param {string} password - Şifre
 * @returns {boolean} Başarılı mı?
 */
export const login = (email, password) => {
  // DEMO için basit kontrol - Production'da backend kullanın!
  if (email === 'admin@ronilab.com' && password === 'ronilab2025') {
    const token = generateId();
    localStorage.setItem(STORAGE_KEYS.AUTH, token);
    return true;
  }
  return false;
};

/**
 * Çıkış yap
 */
export const logout = () => {
  localStorage.removeItem(STORAGE_KEYS.AUTH);
};

/**
 * Giriş durumunu kontrol et
 * @returns {boolean} Giriş yapılmış mı?
 */
export const isAuthenticated = () => {
  return !!localStorage.getItem(STORAGE_KEYS.AUTH);
};

// ============================================
// 10. VERİ YÜKLEME (İLK KURULUM)
// ============================================

/**
 * İlk kurulum için örnek verileri yükle
 */
export const loadInitialData = async () => {
  try {
    // Eğer veri zaten varsa yükleme
    if (getProducts().length > 0) {
      console.log('Veriler zaten yüklü');
      return;
    }
    
    // products.json'dan yükle
    const productsResponse = await fetch('/data/products.json');
    const productsData = await productsResponse.json();
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(productsData.products));
    
    // orders.json'dan yükle
    const ordersResponse = await fetch('/data/orders.json');
    const ordersData = await ordersResponse.json();
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(ordersData.orders));
    
    console.log('Ronilab - İlk veriler yüklendi');
  } catch (error) {
    console.error('İlk veriler yüklenemedi:', error);
  }
};