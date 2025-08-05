// Logic quản lý profile
document.addEventListener('DOMContentLoaded', function() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser') || 'null');
  
  if (!currentUser) {
    // Nếu chưa đăng nhập, chuyển hướng về trang đăng nhập
    window.location.href = 'login.html';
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
  
  // Hiển thị thông tin user
  displayUserInfo(currentUser);
  
  // Event listeners
  const saveBtn = document.querySelector('.save-btn');
  saveBtn.addEventListener('click', function() {
    updateUserInfo();
  });
  
  const actionBtns = document.querySelectorAll('.action-btn');
  actionBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      const action = this.textContent.trim();
      if (action.includes('Chỉnh sửa')) {
        enableEditing();
      } else if (action.includes('Cài đặt')) {
        showMessage('Tính năng đang phát triển!', 'info');
      } else if (action.includes('Đăng xuất')) {
        logout();
      }
    });
  });
});

// Hàm hiển thị thông tin user
function displayUserInfo(user) {
  // Cập nhật avatar và tên
  document.querySelector('.profile-name').textContent = user.fullName;
  document.querySelector('.profile-email').textContent = user.email;
  
  // Cập nhật form thông tin cá nhân
  const inputs = document.querySelectorAll('#personal input');
  inputs[0].value = user.firstName || '';
  inputs[1].value = user.lastName || '';
  inputs[2].value = user.email || '';
  inputs[3].value = user.phone || '';
  
  // Thống kê đơn hàng (đã xóa)
  document.querySelector('.stat-number').textContent = '0';
}

// Hàm bật chế độ chỉnh sửa
function enableEditing() {
  const inputs = document.querySelectorAll('#personal input');
  inputs.forEach(input => {
    input.removeAttribute('readonly');
    input.style.backgroundColor = 'white';
  });
  
  showMessage('Bạn có thể chỉnh sửa thông tin!', 'success');
}

// Hàm cập nhật thông tin user
function updateUserInfo() {
  const firstName = document.getElementById('firstName').value;
  const lastName = document.getElementById('lastName').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  
  if (!firstName || !lastName || !email || !phone) {
    showMessage('Vui lòng nhập đầy đủ thông tin!', 'error');
    return;
  }
  
  // Cập nhật thông tin user
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || sessionStorage.getItem('currentUser'));
  currentUser.firstName = firstName;
  currentUser.lastName = lastName;
  currentUser.fullName = `${firstName} ${lastName}`;
  currentUser.email = email;
  currentUser.phone = phone;
  
  // Lưu lại vào storage
  if (localStorage.getItem('currentUser')) {
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
  } else {
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));
  }
  
  // Cập nhật thông tin hiển thị
  document.querySelector('.profile-name').textContent = currentUser.fullName;
  document.querySelector('.profile-email').textContent = currentUser.email;
  
  // Cập nhật trong danh sách users
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const userIndex = users.findIndex(u => u.id === currentUser.id);
  if (userIndex !== -1) {
    users[userIndex] = currentUser;
    localStorage.setItem('users', JSON.stringify(users));
  }
  
  showMessage('Cập nhật thông tin thành công!', 'success');
  
  // Vô hiệu hóa chỉnh sửa
  const inputs = document.querySelectorAll('#personal input');
  inputs.forEach(input => {
    input.setAttribute('readonly', true);
    input.style.backgroundColor = '#f8f9fa';
  });
}

// Hàm chuyển đổi tabs
function showTab(tabName) {
  // Ẩn tất cả tab content
  const tabContents = document.querySelectorAll('.tab-content');
  tabContents.forEach(content => {
    content.classList.remove('active');
  });
  
  // Bỏ active tất cả tab buttons
  const tabButtons = document.querySelectorAll('.tab-btn');
  tabButtons.forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Hiển thị tab được chọn
  document.getElementById(tabName).classList.add('active');
  event.target.classList.add('active');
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
  } else if (type === 'error') {
    messageDiv.style.background = 'linear-gradient(45deg, #e74c3c, #c0392b)';
  } else {
    messageDiv.style.background = 'linear-gradient(45deg, #3498db, #2980b9)';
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