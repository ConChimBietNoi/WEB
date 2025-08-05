// Logic đăng ký
document.addEventListener('DOMContentLoaded', function() {
  const registerForm = document.querySelector('.register-form form');
  
  registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const terms = document.getElementById('terms').checked;
    
    // Validation
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      showMessage('Vui lòng nhập đầy đủ thông tin!', 'error');
      return;
    }
    
    if (!isValidEmail(email)) {
      showMessage('Email không hợp lệ!', 'error');
      return;
    }
    
    if (password.length < 6) {
      showMessage('Mật khẩu phải có ít nhất 6 ký tự!', 'error');
      return;
    }
    
    if (password !== confirmPassword) {
      showMessage('Mật khẩu xác nhận không khớp!', 'error');
      return;
    }
    
    if (!terms) {
      showMessage('Vui lòng đồng ý với điều khoản sử dụng!', 'error');
      return;
    }
    
    // Kiểm tra email đã tồn tại chưa
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const existingUser = users.find(u => u.email === email);
    
    if (existingUser) {
      showMessage('Email đã được sử dụng!', 'error');
      return;
    }
    
    // Tạo user mới
    const newUser = {
      id: Date.now(),
      firstName: firstName,
      lastName: lastName,
      fullName: `${firstName} ${lastName}`,
      email: email,
      password: password,
      createdAt: new Date().toISOString()
    };
    
    // Lưu user vào localStorage
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showMessage('Đăng ký thành công! Chuyển đến trang đăng nhập...', 'success');
    
    // Chuyển hướng sau 2 giây
    setTimeout(() => {
      window.location.href = 'login.html';
    }, 2000);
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