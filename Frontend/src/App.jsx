import { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  const fetchProducts = async () => {
    const res = await axios.get('http://localhost:5000/api/products');
    setProducts(res.data);
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/products', { name, price: Number(price) });
    setName(''); setPrice('');
    fetchProducts();
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/products/${id}`);
    fetchProducts();
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Quản lý sản phẩm</h1>
      <form onSubmit={handleAdd}>
        <input placeholder="Tên" value={name} onChange={e => setName(e.target.value)} />
        <input placeholder="Giá" type="number" value={price} onChange={e => setPrice(e.target.value)} />
        <button type="submit">Thêm</button>
      </form>
      <ul>
        {products.map(p => (
          <li key={p.id}>
            {p.name} - {p.price} VNĐ 
            <button onClick={() => handleDelete(p.id)}>Xóa</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;