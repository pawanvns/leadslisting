import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';

const DashboardGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  useEffect(() => {
    if (selectedBusiness) {
      setLoading(true);
      fetch(`https://blistbackend.aihelth.com/blistserver/api/getPhotos.php?listing_id=${selectedBusiness}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && Array.isArray(data.photos)) {
            setImages(data.photos); // data.photos should be array of {id, url, is_cover, ...}
          } else {
            setImages([]);
          }
          setLoading(false);
        })
        .catch(() => {
          setImages([]);
          setLoading(false);
        });
    }
  }, [selectedBusiness]);

  const handleUpload = (e) => {
    const files = e.target.files;
    if (!files.length || !selectedBusiness) return;
    const formData = new FormData();
    for (let file of files) {
      formData.append('images[]', file);
    }
    formData.append('business_id', selectedBusiness);
    setUploading(true);
    fetch('https://blistbackend.aihelth.com/blistserver/api/upload_gallery.php', {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(() => {
        // Refresh images after upload
        return fetch(`https://blistbackend.aihelth.com/blistserver/api/getPhotos.php?listing_id=${selectedBusiness}`);
      })
      .then(res => res.json())
      .then(data => {
        setImages(data.success && Array.isArray(data.photos) ? data.photos : []);
        setUploading(false);
      })
      .catch(() => setUploading(false));
  };

  const handleDelete = (imageId) => {
    if (!window.confirm('Delete this image?')) return;
    fetch('https://blistbackend.aihelth.com/blistserver/api/delete_gallery_image.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image_id: imageId })
    })
      .then(res => res.json())
      .then(() => {
        setImages(images.filter(img => img.id !== imageId));
      });
  };

  const handleSetCover = (imageId) => {
    fetch('https://blistbackend.aihelth.com/blistserver/api/set_cover_image.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image_id: imageId, business_id: selectedBusiness })
    })
      .then(res => res.json())
      .then(() => {
        // Refresh images to update cover status
        return fetch(`https://blistbackend.aihelth.com/blistserver/api/getPhotos.php?listing_id=${selectedBusiness}`);
      })
      .then(res => res.json())
      .then(data => {
        setImages(data.success && Array.isArray(data.photos) ? data.photos : []);
      });
  };

  return (
    <DashboardLayout>
      <div>
        <h2>Gallery / Photos</h2>
        <p>Manage your business images here.</p>
        {/* Gallery/image management component goes here */}
      </div>
    </DashboardLayout>
  );
};

export default DashboardGallery; 