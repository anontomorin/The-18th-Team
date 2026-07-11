document.addEventListener('DOMContentLoaded', () => {
    const user = checkAuth();
    if (!user) return window.location.href = 'login.html';
    document.getElementById('logoutBtn').addEventListener('click', logout);

    let roomId = 'ABC123'; // 模拟房间号
    document.getElementById('createRoomBtn').addEventListener('click', () => {
        roomId = Math.random().toString(36).substring(2, 8).toUpperCase();
        document.getElementById('roomStatus').innerHTML = `房间已创建：<strong>${roomId}</strong> <button class="copy-room-btn btn-secondary">📋 复制</button>`;
        document.getElementById('closeRoomBtn').classList.remove('hidden');
        // 加载一个示例视频
        document.getElementById('roomVideoPlayer').src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
    });
    document.getElementById('joinRoomBtn').addEventListener('click', () => {
        const input = document.getElementById('roomIdInput').value.trim();
        if (!input) return alert('请输入房间号');
        roomId = input;
        document.getElementById('roomStatus').textContent = `已加入房间 ${roomId}`;
        document.getElementById('roomVideoPlayer').src = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
    });
    document.getElementById('closeRoomBtn').addEventListener('click', () => {
        document.getElementById('roomStatus').textContent = '';
        document.getElementById('roomVideoPlayer').src = '';
        roomId = null;
        document.getElementById('closeRoomBtn').classList.add('hidden');
    });

    // 模拟聊天
    const chatBox = document.getElementById('chatMessages');
    function addMessage(msg) {
        const div = document.createElement('div');
        div.innerHTML = `<b>${user.username}:</b> ${msg}`;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
    }
    document.getElementById('sendChatBtn').addEventListener('click', () => {
        const msg = document.getElementById('chatInput').value.trim();
        if (msg) { addMessage(msg); document.getElementById('chatInput').value = ''; }
    });
});