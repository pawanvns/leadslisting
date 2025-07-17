import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import ImageGallery from '../components/ImageGallery';
import { useAuth } from '../context/AuthContext';
import { businessApi } from '../services/api';
import { getBusinessPhotoUrl, getFallbackImage } from '../utils/imageUtils';

const DashboardGallery = () => {
  const { isAuthenticated, user } = useAuth();
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [userBusinesses, setUserBusinesses] = useState([]);

  // Fetch only user's businesses
  useEffect(() => {
    if (!isAuthenticated || !user) return;
    const fetchBusinesses = async () => {
      const allBusinesses = await businessApi.fetchAll();
      const myBusinesses = allBusinesses.filter(
        b => String(b.userId) === String(user.id) ||
             String(b.userid) === String(user.id) ||
             String(b.ownerId) === String(user.id) ||
             String(b.ownerid) === String(user.id)
      );
      setUserBusinesses(myBusinesses);
      if (myBusinesses.length > 0 && !selectedBusiness) {
        setSelectedBusiness(myBusinesses[0].id);
      }
    };
    fetchBusinesses();
  }, [isAuthenticated, user]);

  useEffect(() => {
    if (selectedBusiness) {
      setLoading(true);
      fetch(`https://blistbackend.aihelth.com/blistserver/api/getPhotos.php?listing_id=${selectedBusiness}`)
        .then(res => res.json())
        .then(data => {
          if (data.success && Array.isArray(data.photos)) {
            setImages(data.photos);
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
    formData.append('listing_id', selectedBusiness);
    setUploading(true);
    fetch('https://blistbackend.aihelth.com/blistserver/api/multipaluploadPhoto.php', {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        setUploading(false);
        if (data.success) {
          // Refresh images after upload
          fetch(`https://blistbackend.aihelth.com/blistserver/api/getPhotos.php?listing_id=${selectedBusiness}`)
            .then(res => res.json())
            .then(data => {
              if (data.success && Array.isArray(data.photos)) {
                setImages(data.photos);
              } else {
                setImages([]);
              }
            });
        } else {
          // Show error
          alert('Upload failed!');
        }
      })
      .catch(() => {
        setUploading(false);
        alert('Upload failed!');
      });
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

  // Map images for gallery
  const galleryImages = images
    .map(img => ({
      url: img.src,
      caption: img.alt || ''
    }))
    .slice(0, 6); // Show up to 6 images

  if (!isAuthenticated) {
    return (
      <DashboardLayout>
        <div>
          <h2>Gallery / Photos</h2>
          <p style={{ color: 'red' }}>Please login to manage your business gallery.</p>
        </div>
      </DashboardLayout>
    );
  }

  if (userBusinesses.length === 0) {
    return (
      <DashboardLayout>
        <div>
          <h2>Gallery / Photos</h2>
          <p style={{ color: 'red' }}>You do not own any businesses. Please add a business first.</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div>
        <h2>Gallery / Photos</h2>
        <p>Manage your business images here.</p>
        {/* Business selector */}
        <div style={{ marginBottom: 20 }}>
          <label htmlFor="business-select">Select Business: </label>
          <select
            id="business-select"
            value={selectedBusiness || ''}
            onChange={e => setSelectedBusiness(e.target.value)}
          >
            {userBusinesses.map(biz => (
              <option key={biz.id} value={biz.id}>{biz.name}</option>
            ))}
          </select>
        </div>
        {/* Upload input */}
        <div style={{ marginBottom: 20 }}>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleUpload}
            disabled={uploading}
          />
          {uploading && <span style={{ marginLeft: 10 }}>Uploading...</span>}
        </div>
        <ImageGallery images={galleryImages} />
      </div>
    </DashboardLayout>
  );
};

export default DashboardGallery; 