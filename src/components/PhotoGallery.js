import React, { useState, useEffect } from 'react';

const PhotoGallery = () => {
    const [photos, setPhotos] = useState([]);
    const [selected, setSelected] = useState(null);
    const [uploading, setUploading] = useState(false);

    const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://blistbackend.aihelth.com/blistserver/api';

    // Set your fixed listing_id here
    const fixedListingId = 123; // Change this to the actual listing_id you want to send

    // Fetch photos
    useEffect(() => {
        const fetchPhotos = async () => {
            try {
                const response = await fetch(`${API_BASE_URL}/getPhotos.php?listing_id=${fixedListingId}`);
                const data = await response.json();

                if (data.success) {
                    setPhotos(data.photos);
                } else {
                    console.error('Failed to fetch photos:', data.message);
                }
            } catch (error) {
                console.error('Error fetching photos:', error);
            }
        };

        fetchPhotos();
    }, [API_BASE_URL, fixedListingId]);

    // Handle file upload with fixed listing_id
    const handlePhotoUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('photo', file);
        formData.append('listing_id', fixedListingId); // Pass the correct listing_id

        setUploading(true);
        try {
            const response = await fetch(`${API_BASE_URL}/uploadPhoto.php`, {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();
            if (data.success) {
                setPhotos((prev) => [...prev, { src: `${API_BASE_URL}/${data.filePath}`, alt: file.name }]);
                alert(data.message);
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.error('Error uploading photo:', error);
            alert('Failed to upload photo.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={{ padding: '20px' }}>
            <h2>Photo Gallery</h2>

            {/* File upload */}
            <div style={{ marginBottom: '20px' }}>
                <input type="file" onChange={handlePhotoUpload} disabled={uploading} />
            </div>

            {/* Photo grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '16px',
            }}>
                {photos.map((photo, idx) => (
                    <img
                        key={idx}
                        src={photo.src}
                        alt={photo.alt || 'Uploaded Photo'}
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

            {/* Fullscreen overlay on click */}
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
                        alt={photos[selected].alt || 'Uploaded Photo'}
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
};

export default PhotoGallery;
