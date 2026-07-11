// 从 URL 参数获取视频 ID
const urlParams = new URLSearchParams(window.location.search);
const videoId = urlParams.get('id') || 1;
const filename = urlParams.get('filename') || 'sample.mp4';

// 静态视频详情（与 app.js 中的 staticVideos 对齐）
const videoDetails = {
    1: { title: '探索宇宙的奥秘', uploader_name: '太空频道', uploader_id: 101, cover: '' },
    2: { title: '城市夜景摄影教程', uploader_name: '摄影学院', uploader_id: 102 },
    3: { title: '机器学习入门指南', uploader_name: 'AI实验室', uploader_id: 103 },
    4: { title: '环游世界Vlog', uploader_name: '旅行达人', uploader_id: 104 },
    5: { title: '健康饮食每日食谱', uploader_name: '美食厨房', uploader_id: 105 },
    6: { title: '极限运动精彩合集', uploader_name: '极限体育', uploader_id: 106 }
};

// 模拟评论和笔记（存储在 localStorage 中以保持刷新）
const commentKey = `comments_${videoId}`;
const noteKey = `notes_${videoId}`;
let comments = JSON.parse(localStorage.getItem(commentKey)) || [
    { username: '观众1', content: '太震撼了！', time: 10 },
    { username: '学习者', content: '受益匪浅', time: 25 }
];
let notes = JSON.parse(localStorage.getItem(noteKey)) || [];

// 视频源：使用一个公开的测试视频
const videoUrl = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (!user) return window.location.href = 'login.html';

    document.getElementById('logoutBtn').addEventListener('click', logout);

    const video = document.getElementById('videoPlayer');
    video.src = videoUrl;
    video.load();

    // 显示视频信息
    const detail = videoDetails[videoId] || { title: '示例视频', uploader_name: '未知' };
    document.getElementById('videoTitle').textContent = detail.title;
    document.getElementById('uploaderLink').textContent = detail.uploader_name;
    document.getElementById('uploaderLink').href = '#';

    // 模拟清晰度选项（无实际切换）
    const sel = document.getElementById('qualitySelector');
    ['1080p', '720p', '480p'].forEach(res => {
        const opt = document.createElement('option');
        opt.value = res;
        opt.textContent = res;
        sel.appendChild(opt);
    });

    // 评论功能
    function renderComments() {
        document.getElementById('commentList').innerHTML = comments.map(c =>
            `<div class="comment-item"><span class="author">${c.username}</span> [${formatTime(c.time)}] ${c.content}</div>`
        ).join('');
    }
    renderComments();
    document.getElementById('sendCommentBtn').addEventListener('click', () => {
        const content = document.getElementById('commentText').value.trim();
        if (!content) return;
        comments.push({ username: window.currentUser.username, content, time: Math.floor(video.currentTime) });
        localStorage.setItem(commentKey, JSON.stringify(comments));
        document.getElementById('commentText').value = '';
        renderComments();
    });

    // 笔记功能
    function renderNotes() {
        document.getElementById('noteList').innerHTML = notes.map(n =>
            `<div class="comment-item">[${formatTime(n.time)}] ${n.text}</div>`
        ).join('');
    }
    renderNotes();
    document.getElementById('addNoteBtn').addEventListener('click', () => {
        const text = document.getElementById('noteText').value.trim();
        if (!text) return;
        notes.push({ text, time: Math.floor(video.currentTime) });
        localStorage.setItem(noteKey, JSON.stringify(notes));
        document.getElementById('noteText').value = '';
        renderNotes();
    });
    document.getElementById('exportNotesBtn').addEventListener('click', () => {
        const txt = notes.map(n => `[${formatTime(n.time)}] ${n.text}`).join('\n');
        const blob = new Blob([txt], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `notes_video_${videoId}.txt`;
        a.click();
    });

    // 纯净模式
    let pureActive = false;
    document.getElementById('pureModeBtn').addEventListener('click', () => {
        pureActive = !pureActive;
        const el = document.querySelector('.navbar');
        if (pureActive) {
            el.style.display = 'none';
            document.querySelectorAll('.comment-section, .video-actions, .video-info').forEach(e => e.style.display = 'none');
            const exitBtn = document.createElement('button');
            exitBtn.className = 'pure-exit-btn';
            exitBtn.textContent = '✖ 退出纯净模式';
            exitBtn.onclick = () => {
                el.style.display = 'flex';
                document.querySelectorAll('.comment-section, .video-actions, .video-info').forEach(e => e.style.display = '');
                document.body.removeChild(exitBtn);
                pureActive = false;
            };
            document.body.appendChild(exitBtn);
        } else {
            el.style.display = 'flex';
            document.querySelector('.pure-exit-btn')?.remove();
        }
    });

    // 画中画
    document.getElementById('pipBtn').addEventListener('click', async () => {
        if (document.pictureInPictureElement) await document.exitPictureInPicture();
        else if (document.pictureInPictureEnabled) await video.requestPictureInPicture();
    });
});