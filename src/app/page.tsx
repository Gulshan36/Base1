'use client';

import React, { useState, useRef } from 'react';
import styles from './page.module.css';

interface MediaItem {
  id: string;
  name: string;
  type: 'image' | 'video';
  base64: string;
  url: string;
  reportLink: string;
}

export default function Home() {
  const [uploads, setUploads] = useState<MediaItem[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const processFile = (file: File) => {
    setIsUploading(true);
    const id = Math.random().toString(36).substr(2, 9);
    const type = file.type.startsWith('video') ? 'video' : 'image';
    
    // Create Blob URL
    const url = URL.createObjectURL(file);

    // Convert to Base64
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      
      // Pattern from User: btoa(JSON.stringify({ ... }))
      // Note: This URL will be very long and might fail for large videos
      let reportLink = '';
      try {
        const payload = JSON.stringify({ name: file.name, type, base64 });
        // Use a more modern and robust Base64 encoding for UTF-8
        const encodedData = btoa(unescape(encodeURIComponent(payload)));
        reportLink = `${window.location.origin}/report#data=${encodeURIComponent(encodedData)}`;
      } catch (e) {
        console.error('Failed to generate shareable link:', e);
      }

      const newItem: MediaItem = {
        id,
        name: file.name,
        type,
        base64,
        url,
        reportLink
      };
      setUploads(prev => [newItem, ...prev]);
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsDataURL(file);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    alert(`${label} copied to clipboard!`);
  };

  const downloadFile = (url: string, name: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className="title-gradient">Media Uploader</h1>
          <p className={styles.subtitle}>Upload images or videos and get their Base64 & shareable URLs</p>
        </header>

        <section className={`${styles.uploadSection} glass-card`}>
          <div 
            className={styles.dropZone}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className={styles.uploadIcon}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <h3>{isUploading ? 'Encoding File...' : 'Click or Drag to Upload'}</h3>
            <p>Support PNG, JPG, MP4, MOV</p>
            <input 
              type="file" 
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*,video/*"
              style={{ display: 'none' }}
            />
          </div>
        </section>

        <section className={styles.listSection}>
          <h2 className={styles.sectionTitle}>Uploaded Files</h2>
          {uploads.length === 0 ? (
            <div className={styles.emptyState}>
              <p>No files uploaded yet.</p>
            </div>
          ) : (
            <div className={styles.mediaGrid}>
              {uploads.map((item) => (
                <div key={item.id} className={`${styles.mediaCard} glass-card`}>
                  <div className={styles.previewContainer}>
                    {item.type === 'image' ? (
                      <img src={item.url} alt={item.name} className={styles.preview} />
                    ) : (
                      <video src={item.url} className={styles.preview} controls />
                    )}
                  </div>
                  <div className={styles.content}>
                    <h3 className={styles.fileName}>{item.name}</h3>
                    <div className={styles.actions}>
                      <a 
                        href={item.reportLink} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn-primary"
                        style={{ fontSize: '0.875rem', padding: '8px 16px' }}
                        title="Shareable URL (Might be too long for videos)"
                      >
                        Share Link
                      </a>
                      <button 
                        onClick={() => copyToClipboard(item.base64, 'Base64')}
                        className={styles.secondaryBtn}
                        title="Copy Base64 string"
                      >
                        Copy Base64
                      </button>
                      <button 
                        onClick={() => copyToClipboard(item.reportLink, 'Share Link')}
                        className={styles.secondaryBtn}
                        title="Copy Shareable URL"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                          <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                        </svg>
                      </button>
                    </div>
                    <div className={styles.metaInfo}>
                      <span className={styles.base64Tag}>Base64 Ready</span>
                      <span className={styles.fileSize}>{item.type.toUpperCase()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
