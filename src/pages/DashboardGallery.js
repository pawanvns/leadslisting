import React, { useEffect, useState } from 'react';
import DashboardLayout from './DashboardLayout';
import ImageGallery from '../components/ImageGallery';
import { useAuth } from '../context/AuthContext';
import { businessApi, API_BASE_URL } from '../services/api';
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
      fetch(`${API_BASE_URL}/getPhotos.php?listing_id=${selectedBusiness}`)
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
    fetch(`${API_BASE_URL}/multipaluploadPhoto.php`, {
      method: 'POST',
      body: formData
    })
      .then(res => res.json())
      .then(data => {
        setUploading(false);
        if (data.success) {
          // Refresh images after upload
          fetch(`${API_BASE_URL}/getPhotos.php?listing_id=${selectedBusiness}`)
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

  // const handleDelete = (imageId) => {
  //   if (!window.confirm('Delete this image?')) return;
  //   fetch(`${API_BASE_URL}/delete_gallery_image.php`, {
  //     method: 'DELETE',
  //     headers: { 'Content-Type': 'application/json' },
  //     body: JSON.stringify({ image_id: imageId })
  //   })
  //     .then(res => res.json())
  //     .then(data => {
  //       if (data.success) {
  //         // Refresh images from backend to ensure permanent delete
  //         fetch(`${API_BASE_URL}/getPhotos.php?listing_id=${selectedBusiness}`)
  //           .then(res => res.json())
  //           .then(data2 => {
  //             if (data2.success && Array.isArray(data2.photos)) {
  //               setImages(data2.photos);
  //             } else {
  //               setImages([]);
  //             }
  //           });
  //       } else {
  //         alert(data.message || 'Failed to delete image.');
  //       }
  //     })
  //     .catch(() => {
  //       alert('Failed to delete image.');
  //     });
  // };


 const handleDelete = async (imageId) => {
  const confirmDelete = window.confirm('Delete this image?');
  if (!confirmDelete) return;

  try {
    const response = await fetch(`${API_BASE_URL}/delete_gallery_image.php`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ image_id: imageId }) // ✅ correct key
    });

    const data = await response.json();

    if (data.success) {
      // Refresh images after successful deletion
      const refresh = await fetch(`${API_BASE_URL}/getPhotos.php?listing_id=${selectedBusiness}`);
      const newData = await refresh.json();

      if (newData.success && Array.isArray(newData.photos)) {
        setImages(newData.photos);
      } else {
        setImages([]);
      }
    } else {
      alert(data.message || 'Failed to delete image.');
    }
  } catch (error) {
    console.error('Delete error:', error);
    alert('Failed to delete image.');
  }
};



  const handleSetCover = (imageId) => {
    fetch(`${API_BASE_URL}/set_cover_image.php`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ image_id: imageId, business_id: selectedBusiness })
    })
      .then(res => res.json())
      .then(() => {
        // Refresh images to update cover status
        return fetch(`${API_BASE_URL}/getPhotos.php?listing_id=${selectedBusiness}`);
      })
      .then(res => res.json())
      .then(data => {
        setImages(data.success && Array.isArray(data.photos) ? data.photos : []);
      });
  };

  // Map images for gallery
  const galleryImages = images
    .map(img => ({
      id: img.id,
      url: img.src, // src must be set in backend as file_path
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
        <div className="gallery-grid">
          {galleryImages.map((img, idx) => (
            <div key={idx} className="gallery-item" style={{ position: 'relative', display: 'inline-block', margin: '10px' }}>
              <img src={img.url} alt={img.caption} style={{ width: '200px', height: '140px', objectFit: 'cover', borderRadius: '8px' }} />
              <button
                style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(255,0,0,0.8)', color: '#fff', border: 'none', borderRadius: '50%', width: 32, height: 32, cursor: 'pointer', fontWeight: 'bold', fontSize: 18 }}
                onClick={() => handleDelete(img.id)}
                title="Delete image"
              >
                &times;
              </button>
              <div style={{ textAlign: 'center', marginTop: 6, fontSize: 14 }}>{img.caption}</div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardGallery;