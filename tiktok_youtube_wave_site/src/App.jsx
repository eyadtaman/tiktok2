import React, { useState, useRef } from 'react';
import html2canvas from 'html2canvas';

export default function App() {
  const [url, setUrl] = useState('');
  const [username, setUsername] = useState('');
  const [comment, setComment] = useState('');
  const [likes, setLikes] = useState(0);
  const commentRef = useRef(null);

  const detectPlatform = (link) => {
    if (link.includes('youtube.com') || link.includes('youtu.be')) return 'youtube';
    if (link.includes('tiktok.com')) return 'tiktok';
    return null;
  };

  const handleDownload = async () => {
    if (commentRef.current) {
      const canvas = await html2canvas(commentRef.current);
      const link = document.createElement('a');
      link.download = 'comment.png';
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const platform = detectPlatform(url);

  return (
    <div className="split-container">
      <div className={`half youtube ${platform === 'youtube' ? 'active' : ''}`}>
        <h1>YouTube</h1>
        <input placeholder="Paste comment link" value={url} onChange={(e) => setUrl(e.target.value)} />
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <textarea placeholder="Comment" value={comment} onChange={(e) => setComment(e.target.value)} />
        <input type="number" placeholder="Likes" value={likes} onChange={(e) => setLikes(e.target.value)} />
      </div>
      <div className={`half tiktok ${platform === 'tiktok' ? 'active' : ''}`}>
        <h1>TikTok</h1>
        <div className="comment-card" ref={commentRef}>
          <strong>{username || 'username'}</strong>
          <p>{comment || 'Sample comment'}</p>
          <span>❤️ {likes || 0}</span>
        </div>
        <button onClick={handleDownload}>Download Screenshot</button>
      </div>
    </div>
  );
}
