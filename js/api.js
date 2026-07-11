// 模拟认证与数据存储（不依赖后端）
window.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

function login(username, password) {
    // 模拟用户验证：只要用户名不为空就允许登录，同时自动创建用户信息
    if (!username || !password) return { error: '用户名和密码不能为空' };
    const user = {
        id: 1,
        username: username,
        role: username.toLowerCase() === 'admin' ? 'admin' : (username.toLowerCase().includes('creator') ? 'creator' : 'viewer'),
        is_child: false
    };
    localStorage.setItem('currentUser', JSON.stringify(user));
    window.currentUser = user;
    return { success: true };
}

function register(username, password, role) {
    // 模拟注册成功
    return { id: Date.now(), success: true };
}

function logout() {
    localStorage.removeItem('currentUser');
    window.currentUser = null;
    window.location.href = 'login.html';
}

// 获取当前用户（供checkAuth使用）
function checkAuth() {
    return window.currentUser;
}

// 工具函数
function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}