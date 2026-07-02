import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useDesignStore from '../store/designStore';
import api from '../api/config';
import { Upload as UploadIcon, X } from 'lucide-react';

const CATEGORIES = [
  'Landing Page',
  'Dashboard',
  'Mobile App',
  'E-commerce',
  'Login/Signup',
  'Cards',
  'Nav/Sidebar',
];

const Upload = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Landing Page',
    tags: '',
  });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const { createDesign } = useDesignStore();
  const navigate = useNavigate();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result);
      reader.readAsDataURL(selected);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert('Please select an image');

    setIsUploading(true);
    try {
      const token = localStorage.getItem('token');

      // 1. Upload to Cloudinary via server
      const uploadFormData = new FormData();
      uploadFormData.append('image', file);

      const uploadRes = await api.post('/upload', uploadFormData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${token}`
        },
      });

      const { url, thumbnail } = uploadRes.data;

      // 2. Create Design record
      const success = await createDesign({
        ...formData,
        image: url,
        thumbnail,
        tags: formData.tags.split(',').map(tag => tag.trim()),
      });

      if (success) {
        navigate('/');
      }
    } catch (error) {
      alert('Upload failed: ' + (error.response?.data?.error || error.message));
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-8">Upload New Design</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Upload Area */}
        <div className="flex flex-col">
          <label className="label font-semibold">Design Preview</label>
          <div
            className={`border-2 border-dashed border-base-300 rounded-xl aspect-video flex flex-col items-center justify-center relative overflow-hidden bg-base-100 ${!preview ? 'hover:border-primary cursor-pointer' : ''}`}
            onClick={() => !preview && document.getElementById('file-input').click()}
          >
            {preview ? (
              <>
                <img src={preview} alt="Preview" className="w-full h-full object-contain" />
                <button
                  onClick={(e) => { e.stopPropagation(); setPreview(null); setFile(null); }}
                  className="absolute top-2 right-2 btn btn-circle btn-xs btn-error"
                >
                  <X size={14} />
                </button>
              </>
            ) : (
              <div className="text-center p-8">
                <UploadIcon className="mx-auto mb-4 opacity-30" size={48} />
                <p className="opacity-50">Click to upload or drag and drop</p>
                <p className="text-xs opacity-30 mt-2">PNG, JPG up to 10MB</p>
              </div>
            )}
            <input
              id="file-input"
              type="file"
              className="hidden"
              accept="image/*"
              onChange={handleFileChange}
            />
          </div>
        </div>

        {/* Form Details */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Title</span></label>
            <input
              type="text"
              placeholder="e.g. Modern Dashboard UI"
              className="input input-bordered"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Category</span></label>
            <select
              className="select select-bordered"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Tags (comma separated)</span></label>
            <input
              type="text"
              placeholder="minimal, darkmode, glassmorphism"
              className="input input-bordered"
              value={formData.tags}
              onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
            />
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text font-semibold">Description</span></label>
            <textarea
              className="textarea textarea-bordered h-24"
              placeholder="Tell us about your design..."
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            ></textarea>
          </div>

          <button
            type="submit"
            className={`btn btn-primary w-full mt-4 ${isUploading ? 'loading' : ''}`}
            disabled={isUploading}
          >
            {isUploading ? 'Uploading...' : 'Publish Design'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Upload;
