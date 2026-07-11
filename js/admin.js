const pendingVideos = [
    { id: 1, title: '新上传视频A', uploader_name: '用户A', status: 'pending', filename: 'test.mp4' },
    { id: 2, title: '待审核教程', uploader_name: '创作者B', status: 'pending', filename: 'tutorial.mp4' },
    { id: 3, title: '已通过视频C', uploader_name: '用户C', status: 'approved', filename: 'approved.mp4' }
];

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (!user || user.role !== 'admin') return window.location.href = 'index.html';
    document.getElementById('logoutBtn').addEventListener('click', logout);

    const grid = document.getElementById('adminVideoGrid');
    function render() {
        grid.innerHTML = pendingVideos.map(v => {
            let actions = '';
            if (v.status === 'pending') {
                actions = `
                    <button class="btn" onclick="updateStatus(${v.id},'approved')">通过</button>
                    <button class="btn-danger" onclick="updateStatus(${v.id},'rejected')">拒绝</button>
                `;
            } else {
                actions = `<span style="color:var(--text-muted);">${v.status === 'approved' ? '已通过' : '已拒绝'}</span>`;
            }
            return `<div class="video-card">
                <div class="thumbnail" style="display:flex; align-items:center; justify-content:center; font-size:2rem; color:var(--primary);">▶️</div>
                <div class="info">
                    <div class="title">${v.title}</div>
                    <div class="meta">上传者：${v.uploader_name} | 状态：${v.status}</div>
                    <div style="margin-top:0.5rem;">${actions}</div>
                </div>
            </div>`;
        }).join('');
    }
    window.updateStatus = (id, newStatus) => {
        const video = pendingVideos.find(v => v.id === id);
        if (video) video.status = newStatus;
        render();
    };
    render();

    document.getElementById('genInviteBtn').addEventListener('click', () => {
        const code = Math.random().toString(36).substring(2, 10).toUpperCase();
        document.getElementById('inviteDisplay').innerHTML = `邀请码：<strong>${code}</strong> (演示)`;
    });
});
