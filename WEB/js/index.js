// Logic quản lý đăng nhập và giỏ hàng cho trang chủ
document.addEventListener('DOMContentLoaded', function() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || 'null');
  const loginLink = document.querySelector('nav a[href="login.html"]');
  const profileLink = document.querySelector('nav a[href="profile.html"]');
  
  if (currentUser) {
    // Thay đổi link đăng nhập thành thông tin user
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
    
    // Thêm vào nav
    const nav = document.querySelector('nav');
    nav.appendChild(logoutBtn);
    
    // Thêm event listener cho nút đăng xuất
    function logout() {
      localStorage.removeItem('currentUser');
      sessionStorage.removeItem('currentUser');
      showMessage('Đã đăng xuất thành công!', 'success');
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    }
  }
  
  // Logic thêm vào giỏ hàng
  const addToCartButtons = document.querySelectorAll('.add-to-cart');
  addToCartButtons.forEach(button => {
    button.addEventListener('click', function() {
      if (!currentUser) {
        showMessage('Vui lòng đăng nhập để thêm sản phẩm vào giỏ hàng!', 'error');
        return;
      }
      
      const productCard = this.closest('.product-card');
      const productName = productCard.querySelector('.product-name').textContent;
      const productPrice = productCard.querySelector('.product-price').textContent;
      const productSpecs = productCard.querySelector('.product-specs').textContent;
      
      // Lấy giỏ hàng hiện tại
      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      
      // Kiểm tra sản phẩm đã có trong giỏ hàng chưa
      const existingItem = cart.find(item => item.name === productName);
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        cart.push({
          id: Date.now(),
          name: productName,
          price: productPrice,
          specs: productSpecs,
          quantity: 1
        });
      }
      
      localStorage.setItem('cart', JSON.stringify(cart));
      showMessage('Đã thêm sản phẩm vào giỏ hàng!', 'success');
    });
  });
});

// Hàm hiển thị thông báo
function showMessage(message, type) {
  // Xóa thông báo cũ nếu có
  const existingMessage = document.querySelector('.message');
  if (existingMessage) {
    existingMessage.remove();
  }
  
  // Tạo thông báo mới
  const messageDiv = document.createElement('div');
  messageDiv.className = `message ${type}`;
  messageDiv.textContent = message;
  
  // Thêm styles cho message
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
  
  // Thêm CSS animation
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
  
  // Tự động xóa sau 5 giây
  setTimeout(() => {
    messageDiv.remove();
  }, 5000);
} 