document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (!user || user.role !== 'creator') return window.location.href = 'index.html';
    document.getElementById('logoutBtn').addEventListener('click', logout);

    document.getElementById('uploadBtn').addEventListener('click', () => {
        const fileInput = document.getElementById('videoFile');
        if (!fileInput.files.length) return alert('请选择视频文件');

        // 模拟上传进度
        const progressWrapper = document.getElementById('progressWrapper');
        const progressBar = document.getElementById('progressBar');
        const status = document.getElementById('uploadStatus');
        progressWrapper.classList.remove('hidden');
        status.textContent = '上传中...';
        let width = 0;
        const interval = setInterval(() => {
            width += Math.random() * 15;
            if (width >= 100) {
                width = 100;
                clearInterval(interval);
                status.textContent = '✅ 上传成功！（模拟）';
                setTimeout(() => location.href = 'index.html', 1500);
            }
            progressBar.style.width = width + '%';
            progressBar.textContent = Math.floor(width) + '%';
        }, 300);
    });
});