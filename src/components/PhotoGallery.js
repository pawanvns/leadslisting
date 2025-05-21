import React, { useState } from 'react';

const photos = [
    {
        src: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600',
        alt: 'Forest',
    },
    {
        src: 'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?w=600',
        alt: 'Mountains',
    },
    {
        src: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=600',
        alt: 'Beach',
    },
    {
        src: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600',
        alt: 'Desert',
    },
];

function PhotoGallery() {
    const [selected, setSelected] = useState(null);

    return (
        <div>
            <h2>Photo Gallery</h2>
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
            }}>
                {photos.map((photo, idx) => (
                    <img
                        key={idx}
                        src={photo.src}
                        alt={photo.alt}
                        style={{
                            width: '100%',
                            height: '200px',
                            objectFit: 'cover',
                            cursor: 'pointer',
                            border: selected === idx ? '4px solid #0078d4' : '2px solid #eee',
                            borderRadius: '8px',
                            transition: 'border 0.2s',
                        }}
                        onClick={() => setSelected(idx)}
                    />
                ))}
            </div>
            {selected !== null && (
                <div
                    style={{
                        position: 'fixed',
                        top: 0, left: 0, right: 0, bottom: 0,
                        background: 'rgba(0,0,0,0.7)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1000,
                    }}
                    onClick={() => setSelected(null)}
                >
                    <img
                        src={photos[selected].src}
                        alt={photos[selected].alt}
                        style={{
                            maxHeight: '80vh',
                            maxWidth: '90vw',
                            borderRadius: '12px',
                            boxShadow: '0 4px 32px rgba(0,0,0,0.5)',
                        }}
                    />
                </div>
            )}
        </div>
    );
}

export default PhotoGallery;