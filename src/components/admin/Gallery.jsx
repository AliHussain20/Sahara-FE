import React, { useState, useEffect } from 'react';
import adminApi from '../../services/adminApi';
import { STORAGE_URL } from '../../services/config';

const Gallery = () => {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [imageFile, setImageFile] = useState(null);
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('hospital');
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        adminApi.get('/admin/gallery')
            .then(res => { setImages(res.data); setLoading(false); })
            .catch(() => setLoading(false));
    }, []);

    const handleUpload = async (e) => {
        e.preventDefault();
        if (!imageFile) return;
        setUploading(true);
        const formData = new FormData();
        formData.append('image', imageFile);
        formData.append('title', title);
        formData.append('category', category);

        try {
            const res = await adminApi.post('/admin/gallery', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setImages([res.data, ...images]);
            setTitle('');
            setImageFile(null);
            setCategory('hospital');
        } catch (e) {
            alert('Failed to upload image');
        }
        setUploading(false);
    };

    const handleToggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'hidden' ? 'active' : 'hidden';
        try {
            // Hitting your administrative update route
            await adminApi.post(`/admin/gallery/${id}`, { status: newStatus });
            
            // Instantly update the UI state
            setImages(images.map(img => 
                img.id === id ? { ...img, status: newStatus } : img
            ));
        } catch (e) {
            alert('Failed to update image visibility');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this image?')) return;
        try {
            await adminApi.delete(`/admin/gallery/${id}`);
            setImages(images.filter(img => img.id !== id));
        } catch (e) {}
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Gallery</h1>

            {/* Upload Form */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="font-bold text-gray-900 mb-4">Upload New Image</h3>
                <form onSubmit={handleUpload} className="flex flex-wrap gap-4 items-end">
                    <div className="flex-1 min-w-48">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Title</label>
                        <input
                            type="text"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            placeholder="Image title"
                            className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-950"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Category</label>
                        <select
                            value={category}
                            onChange={e => setCategory(e.target.value)}
                            className="border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-blue-950"
                        >
                            <option value="hospital">Hospital</option>
                            <option value="patients">Patients</option>
                            <option value="events">Events</option>
                            <option value="general">General</option>
                        </select>
                    </div>
                    <div className="flex-1 min-w-48">
                        <label className="block text-xs font-semibold text-gray-600 mb-1">Image File</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={e => setImageFile(e.target.files[0])}
                            required
                            className="w-full text-sm text-gray-500"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={uploading}
                        className="px-6 py-2 bg-blue-950 text-white rounded-xl text-sm font-semibold hover:bg-blue-900 disabled:opacity-50"
                    >
                        {uploading ? 'Uploading...' : 'Upload'}
                    </button>
                </form>
            </div>

            {/* Images Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {loading ? (
                    <p className="text-gray-400 col-span-4">Loading...</p>
                ) : images.map(img => (
                    <div 
                        key={img.id} 
                        className={`bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group transition-all duration-200 ${
                            img.status === 'hidden' ? 'opacity-60 border-amber-200 bg-amber-50/10' : ''
                        }`}
                    >
                        <div className="relative h-40 overflow-hidden">
                            {/* Hidden Indicator Badge */}
                            {img.status === 'hidden' && (
                                <div className="absolute top-2 left-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-md z-10 shadow-sm">
                                    Hidden
                                </div>
                            )}

                            <img
                                src={`${STORAGE_URL}/${img.image}`}
                                alt={img.title}
                                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                            />
                            
                            {/* Hover Overlay Controls */}
                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                <button
                                    onClick={() => handleToggleStatus(img.id, img.status)}
                                    className={`px-4 py-1.5 rounded-xl text-xs font-semibold w-24 shadow-sm transition-colors ${
                                        img.status === 'hidden' 
                                            ? 'bg-emerald-600 hover:bg-emerald-700 text-white' 
                                            : 'bg-gray-700 hover:bg-gray-800 text-white'
                                    }`}
                                >
                                    {img.status === 'hidden' ? 'Show Image' : 'Hide Image'}
                                </button>
                                <button
                                    onClick={() => handleDelete(img.id)}
                                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-xl text-xs font-semibold w-24 shadow-sm"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                        <div className="p-3">
                            <p className="text-sm font-semibold text-gray-900 truncate">{img.title || 'Untitled'}</p>
                            <p className="text-xs text-gray-400 capitalize">{img.category}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Gallery;