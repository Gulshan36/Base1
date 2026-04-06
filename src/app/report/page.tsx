'use client';

import React, { useEffect, useState } from 'react';
import styles from './report.module.css';

export default function ReportPage() {
  const [mediaData, setMediaData] = useState<{ name: string; type: string; base64: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Reading from hash (#data=...)
    const getHashData = () => {
      const hash = window.location.hash;
      if (!hash.includes('data=')) return null;
      return hash.split('data=')[1];
    };

    const encodedData = getHashData();

    if (encodedData) {
      try {
        // First step: URL Decode the encoded data
        const urlDecoded = decodeURIComponent(encodedData);
        // Second step: Base64 decode to binary string, then handle UTF-8
        const decodedString = decodeURIComponent(escape(atob(urlDecoded)));
        const data = JSON.parse(decodedString);
        
        if (data.base64 && data.type) {
          setMediaData(data);
        } else {
          setError('Invalid data structure found.');
        }
      } catch (e) {
        console.error('Decoding error traceback:', e);
        setError('Decoding failed. The file might be slightly too large for the browser URL limit, or the link was corrupted when sharing.');
      }
    } else {
      setError('No media data detected in the link. Please try uploading again.');
    }
  }, []);

  if (error) {
    return (
      <div className={styles.errorContainer}>
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <h2 style={{ color: '#ef4444' }}>Error</h2>
          <p style={{ margin: '20px 0', color: '#94a3b8' }}>{error}</p>
          <a href="/" className="btn-primary">Go Back</a>
        </div>
      </div>
    );
  }

  if (!mediaData) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loader}></div>
        <p>Decoding shared media...</p>
      </div>
    );
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className="title-gradient">Shared Media Report</h1>
          <p className={styles.subtitle}>Viewing: {mediaData.name}</p>
        </header>

        <section className={`${styles.viewCard} glass-card`}>
          <div className={styles.mediaContainer}>
            {mediaData.type === 'video' ? (
              <video src={mediaData.base64} controls autoPlay className={styles.media} />
            ) : (
              <img src={mediaData.base64} alt={mediaData.name} className={styles.media} />
            )}
          </div>
          <div className={styles.details}>
            <h3>{mediaData.name}</h3>
            <span className={styles.tag}>{mediaData.type.toUpperCase()}</span>
            <div style={{ marginTop: '20px' }}>
               <a href="/" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>Upload New</a>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
