document.addEventListener('DOMContentLoaded', () => {
  const user = checkAuth();
  if (!user) return window.location.href = 'login.html';
  document.getElementById('logoutBtn').addEventListener('click', logout);

  // 个人信息（模拟数据）
  document.getElementById('profileUsername').textContent = user.username;
  document.getElementById('statFollowers').textContent = 1000;
  document.getElementById('statComments').textContent = 42;
  document.getElementById('statViews').textContent = '600万';

  // 模拟视频数据
  const myVideos = [
    { id: 1, title: '旅游', created_at: '2026-06-12', status: 'approved', is_private: false },
    { id: 2, title: '游戏实况', created_at: '2026-06-12', status: 'pending', is_private: false },
    { id: 3, title: '游戏测评', created_at: '2026-06-12', status: 'approved', is_private: true }
  ];

  function renderVideos() {
    const container = document.getElementById('myVideosList');
    container.innerHTML = myVideos.map(v => `
      <div class="video-item-card">
        <div class="video-thumb"></div>
        <div class="video-details">
          <div class="video-title">${v.title}</div>
          <div class="video-meta">${v.created_at} 上传 · ${v.status === 'pending' ? '审核中' : '已发布'} ${v.is_private ? '· 已私密' : ''}</div>
        </div>
        <div class="video-actions">
          <button class="btn-secondary btn-sm" onclick="alert('功能开发中')">编辑</button>
          <button class="btn-secondary btn-sm" onclick="togglePrivacy(${v.id})">${v.is_private ? '设为公开' : '设为私密'}</button>
          <button class="btn-danger btn-sm" onclick="deleteVideo(${v.id})">删除</button>
        </div>
      </div>
    `).join('');
  }

  window.togglePrivacy = (id) => {
    const v = myVideos.find(v => v.id === id);
    if (v) v.is_private = !v.is_private;
    renderVideos();
  };
  window.deleteVideo = (id) => {
    if (!confirm('确定删除该视频吗？')) return;
    const idx = myVideos.findIndex(v => v.id === id);
    if (idx !== -1) myVideos.splice(idx, 1);
    renderVideos();
  };

  renderVideos();

  // 标签切换
  const tabs = document.querySelectorAll('.profile-tabs .tag');
  const contents = document.querySelectorAll('.tab-content');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      contents.forEach(c => c.classList.add('hidden'));
      const target = document.getElementById(`tab-${tab.dataset.tab}`);
      if (target) target.classList.remove('hidden');
    });
  });

  // 注销账号（演示）
  document.getElementById('deleteAccountBtn').addEventListener('click', () => {
    alert('演示模式：账号注销功能不可用');
  });
});