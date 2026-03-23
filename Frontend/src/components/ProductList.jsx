import React from 'react';

const ProductList = ({ products, onDelete, onEdit }) => {
    return (
        <div className="product-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
            {products.map((p) => (
                <div key={p.id} className="card" style={{ border: '1px solid #ccc', padding: '10px' }}>
                    <img src={p.image} alt={p.name} style={{ width: '100%', height: '150px', objectFit: 'cover' }} />
                    <h3>{p.name}</h3>
                    <p>Loại: {p.category}</p>
                    <p>Giá: <strong>${p.price}</strong></p>
                    <p>Kho: {p.stock}</p>
                    <button onClick={() => onEdit(p)}>Sửa</button>
                    <button onClick={() => onDelete(p.id)} style={{ color: 'red' }}>Xóa</button>
                </div>
            ))}
        </div>
    );
};

export default ProductList;