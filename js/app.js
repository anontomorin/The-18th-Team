// 静态视频数据（模拟）
const staticVideos = [
    { id: 1, title: '探索宇宙的奥秘', filename: 'space.mp4', uploader_name: '太空频道', views: 120000, status: 'approved', cover: '', is_private: false },
    { id: 2, title: '城市夜景摄影教程', filename: 'city.mp4', uploader_name: '摄影学院', views: 85000, status: 'approved', cover: '', is_private: false },
    { id: 3, title: '机器学习入门指南', filename: 'ml.mp4', uploader_name: 'AI实验室', views: 150000, status: 'approved', cover: '', is_private: false },
    { id: 4, title: '环游世界Vlog', filename: 'travel.mp4', uploader_name: '旅行达人', views: 230000, status: 'pending', cover: '', is_private: false },
    { id: 5, title: '健康饮食每日食谱', filename: 'food.mp4', uploader_name: '美食厨房', views: 62000, status: 'approved', cover: '', is_private: true },
    { id: 6, title: '极限运动精彩合集', filename: 'sports.mp4', uploader_name: '极限体育', views: 180000, status: 'approved', cover: '', is_private: false },
];

(async () => {
    const user = checkAuth();
    if (!user) return window.location.href = 'login.html';

    // 显示管理后台链接（角色为admin）
    if (user.role === 'admin') {
        const adminLink = document.getElementById('adminLink');
        if (adminLink) adminLink.style.display = 'flex';
    }

    document.getElementById('logoutBtn').addEventListener('click', logout);
    loadLibrary();
    document.getElementById('tagFilterInput').addEventListener('input', e => {
        const f = e.target.value.toLowerCase();
        document.querySelectorAll('.video-card').forEach(card => {
            const tags = card.dataset.tags || '';
            card.style.display = tags.includes(f) || f === '' ? '' : 'none';
        });
    });
})();

function loadLibrary() {
    const grid = document.getElementById('videoGrid');
    grid.innerHTML = staticVideos.map(v => {
        const tagList = v.status !== 'approved' ? [] : ['示例标签'];
        return `
        <article class="video-card" data-tags="${tagList.join(',')}" onclick="location.href='player.html?id=${v.id}&filename=${v.filename}'">
            <div class="thumbnail" style="background:#D9D9E5; display:flex; align-items:center; justify-content:center;">
                <i class="fas fa-play" style="font-size:2rem; color:var(--primary);"></i>
                <button class="copy-id-btn" onclick="event.stopPropagation();">ID: ${v.id}</button>
            </div>
            <div class="info">
                <div class="title">${v.title} ${v.is_private ? '🔒' : ''} ${v.status === 'pending' ? '<span style="color:var(--primary);">[待审核]</span>' : ''}</div>
                <div class="meta">${v.uploader_name} · ${v.views}次观看</div>
                <div class="tags">${tagList.map(t => `<span class="tag-badge">${t}</span>`).join('')}</div>
            </div>
            <div class="card-footer">
                <button class="tag-btn" onclick="event.stopPropagation();"><i class="fas fa-plus-circle"></i> 添加标签</button>
            </div>
        </article>`;
    }).join('');
}