// Logic đăng nhập
document.addEventListener('DOMContentLoaded', function() {
  const loginForm = document.querySelector('.login-form form');
  
  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const remember = document.querySelector('input[name="remember"]').checked;
    
    // Validation
    if (!email || !password) {
      showMessage('Vui lòng nhập đầy đủ thông tin!', 'error');
      return;
    }
    
    if (!isValidEmail(email)) {
      showMessage('Email không hợp lệ!', 'error');
      return;
    }
    
    // Kiểm tra thông tin đăng nhập
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      // Lưu thông tin đăng nhập
      if (remember) {
        localStorage.setItem('currentUser', JSON.stringify(user));
      } else {
        sessionStorage.setItem('currentUser', JSON.stringify(user));
      }
      
      showMessage('Đăng nhập thành công! Chuyển hướng...', 'success');
      
      // Chuyển hướng sau 2 giây
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 2000);
    } else {
      showMessage('Email hoặc mật khẩu không đúng!', 'error');
    }
  });
  
  // Kiểm tra nếu đã đăng nhập
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || 'null');
  if (currentUser) {
    window.location.href = 'index.html';
  }
});

// Hàm kiểm tra email hợp lệ
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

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