import React, { useState, useEffect } from 'react';

const ProductForm = ({ onSubmit, editData }) => {
    const [formData, setFormData] = useState({
        name: '', category: '', price: '', image: '', stock: ''
    });

    useEffect(() => {
        if (editData) setFormData(editData);
        else setFormData({ name: '', category: '', price: '', image: '', stock: '' });
    }, [editData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit} style={{ marginBottom: '30px' }}>
            <h2>{editData ? "Cập nhật sản phẩm" : "Thêm sản phẩm mới"}</h2>
            <input placeholder="Tên sản phẩm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required />
            <input placeholder="Loại (Category)" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} required />
            <input type="number" placeholder="Giá" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required />
            <input placeholder="Link ảnh" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} required />
            <input type="number" placeholder="Số lượng kho" value={formData.stock} onChange={e => setFormData({...formData, stock: e.target.value})} required />
            <button type="submit">{editData ? "Lưu thay đổi" : "Thêm mới"}</button>
        </form>
    );
};

export default ProductForm;