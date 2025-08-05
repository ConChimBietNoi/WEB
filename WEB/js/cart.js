// Logic quản lý giỏ hàng
document.addEventListener('DOMContentLoaded', function() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || 'null');
  
  if (!currentUser) {
    // Nếu chưa đăng nhập, chuyển hướng về trang chủ
    window.location.href = 'index.html';
    return;
  }
  
  // Hiển thị thông tin user trong header
  const loginLink = document.querySelector('nav a[href="login.html"]');
  loginLink.innerHTML = '<i class="fas fa-user"></i> ' + currentUser.fullName;
  loginLink.href = 'profile.html';
  
  // Thêm nút đăng xuất
  const logoutBtn = document.createElement('a');
  logoutBtn.href = '#';
  logoutBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Đăng xuất';
  logoutBtn.style.color = '#ffd700';
  logoutBtn.addEventListener('click', function(e) {
    e.preventDefault();
    logout();
  });
  
  const nav = document.querySelector('nav');
  nav.appendChild(logoutBtn);
  
  function logout() {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    showMessage('Đã đăng xuất thành công!', 'success');
    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1500);
  }
  
  // Load và hiển thị giỏ hàng
  loadCart();
  
  // Event listeners cho các nút
  document.addEventListener('click', function(e) {
    if (e.target.classList.contains('quantity-btn')) {
      const itemId = e.target.closest('.cart-item').dataset.id;
      const action = e.target.textContent;
      updateQuantity(itemId, action);
    }
    
    if (e.target.classList.contains('remove-btn')) {
      const itemId = e.target.closest('.cart-item').dataset.id;
      removeItem(itemId);
    }
  });
  
  // Event listener cho nút thanh toán
  const checkoutBtn = document.querySelector('.checkout-btn');
  checkoutBtn.addEventListener('click', function() {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (cart.length === 0) {
      showMessage('Giỏ hàng trống!', 'error');
      return;
    }
    
    showMessage('Đang xử lý thanh toán...', 'success');
    setTimeout(() => {
      // Xóa giỏ hàng sau khi thanh toán
      localStorage.removeItem('cart');
      showMessage('Thanh toán thành công!', 'success');
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 2000);
    }, 2000);
  });
});

// Hàm load giỏ hàng
function loadCart() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const cartContainer = document.querySelector('.cart-container');
  const cartHeader = document.querySelector('.cart-header');
  
  if (cart.length === 0) {
    // Hiển thị giỏ hàng trống
    cartContainer.innerHTML = `
      <div class="cart-header">
        <i class="fas fa-shopping-cart"></i> Giỏ hàng của bạn
      </div>
      <div class="empty-cart">
        <i class="fas fa-shopping-bag"></i>
        <h3>Giỏ hàng trống</h3>
        <p>Bạn chưa có sản phẩm nào trong giỏ hàng</p>
        <a href="index.html" class="continue-shopping">
          <i class="fas fa-arrow-left"></i> Tiếp tục mua sắm
        </a>
      </div>
    `;
    
    // Ẩn phần tổng kết
    document.querySelector('.cart-summary').style.display = 'none';
    return;
  }
  
  // Hiển thị sản phẩm trong giỏ hàng
  let cartHTML = `
    <div class="cart-header">
      <i class="fas fa-shopping-cart"></i> Sản phẩm trong giỏ hàng
    </div>
  `;
  
  cart.forEach(item => {
    // Tạo ảnh dựa trên tên sản phẩm
    let imageUrl = 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'; // MacBook default
    
    if (item.name.includes('Dell')) {
      imageUrl = 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
    } else if (item.name.includes('ASUS') || item.name.includes('ROG')) {
      imageUrl = 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
    } else if (item.name.includes('Lenovo') || item.name.includes('ThinkPad')) {
      imageUrl = 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
    } else if (item.name.includes('HP')) {
      imageUrl = 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
    } else if (item.name.includes('Acer')) {
      imageUrl = 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80';
    }
    
    cartHTML += `
      <div class="cart-item" data-id="${item.id}">
        <div class="item-image">
          <img src="${imageUrl}" alt="${item.name}">
        </div>
        <div class="item-details">
          <div class="item-name">${item.name}</div>
          <div class="item-specs">${item.specs}</div>
          <div class="item-price">${item.price}</div>
        </div>
        <div class="item-actions">
          <div class="quantity-controls">
            <button class="quantity-btn">-</button>
            <span class="quantity-display">${item.quantity}</span>
            <button class="quantity-btn">+</button>
          </div>
          <button class="remove-btn">
            <i class="fas fa-trash"></i> Xóa
          </button>
        </div>
      </div>
    `;
  });
  
  cartContainer.innerHTML = cartHTML;
  
  // Cập nhật tổng kết
  updateSummary();
}

// Hàm cập nhật số lượng
function updateQuantity(itemId, action) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const item = cart.find(item => item.id == itemId);
  
  if (item) {
    if (action === '+') {
      item.quantity += 1;
    } else if (action === '-' && item.quantity > 1) {
      item.quantity -= 1;
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
  }
}

// Hàm xóa sản phẩm
function removeItem(itemId) {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  const updatedCart = cart.filter(item => item.id != itemId);
  
  localStorage.setItem('cart', JSON.stringify(updatedCart));
  loadCart();
  showMessage('Đã xóa sản phẩm khỏi giỏ hàng!', 'success');
}

// Hàm cập nhật tổng kết
function updateSummary() {
  const cart = JSON.parse(localStorage.getItem('cart') || '[]');
  let subtotal = 0;
  
  cart.forEach(item => {
    const price = parseInt(item.price.replace(/[^\d]/g, ''));
    subtotal += price * item.quantity;
  });
  
  const shipping = 0; // Miễn phí vận chuyển
  const vat = Math.round(subtotal * 0.1); // 10% VAT
  const total = subtotal + shipping + vat;
  
  // Cập nhật hiển thị
  const summaryRows = document.querySelectorAll('.summary-row');
  summaryRows[0].querySelector('span:last-child').textContent = formatPrice(subtotal);
  summaryRows[1].querySelector('span:last-child').textContent = 'Miễn phí';
  summaryRows[2].querySelector('span:last-child').textContent = formatPrice(vat);
  summaryRows[3].querySelector('span:last-child').textContent = formatPrice(total);
}

// Hàm format giá tiền
function formatPrice(price) {
  return price.toLocaleString('vi-VN') + 'đ';
}

// Hàm hiển thị thông báo
function showMessage(message, type) {
  const existingMessage = document.querySelector('.message');
  if (existingMessage) {
    existingMessage.remove();
  }
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = message;
  
  messageDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 15px 20px;
    border-radius: 10px;
    color: white;
    font-weight: bold;
    z-index: 10000;
    animation: slideIn 0.3s ease;
    max-width: 300px;
  `;
  
  if (type === 'success') {
    messageDiv.style.background = 'linear-gradient(45deg, #27ae60, #2ecc71)';
  } else {
    messageDiv.style.background = 'linear-gradient(45deg, #e74c3c, #c0392b)';
  }
  
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(messageDiv);
  
  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
} 