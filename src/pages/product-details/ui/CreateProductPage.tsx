import { useState, useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { addProduct, updateProduct } from '../../../entities/product/model/productSlice.ts';
import type { RootState } from '../../../app/store.ts';

export const CreateProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const userProducts = useSelector((state: RootState) => state.product.userProducts);
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    title: '',
    price: '',
    stock: '10',
    category: 'beauty',
    description: '',
    thumbnail: 'https://placehold.co/400/1a1a1a/white?text=New+Product',
    isPublished: true // ПУНКТ: Состояние тумблера
  });

  useEffect(() => {
    if (isEdit) {
      const existing = userProducts.find(p => p.id === Number(id));
      if (existing) {
        setForm({
          title: existing.title,
          price: String(existing.price),
          stock: String(existing.stock),
          category: existing.category,
          description: existing.description,
          thumbnail: existing.thumbnail,
          isPublished: existing.isPublished !== false
        });
      }
    }
  }, [id, isEdit, userProducts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const productData = {
      id: isEdit ? Number(id) : Date.now(),
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      images: [form.thumbnail],
      rating: 5,
      reviews: []
    };

    if (isEdit) dispatch(updateProduct(productData));
    else dispatch(addProduct(productData));
    navigate('/products');
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', color: '#fff', padding: '20px' }}>
      <nav style={{ marginBottom: '30px', textAlign: 'center' }}>
        <Link to="/products" style={{ color: '#006fee', textDecoration: 'none', fontWeight: 'bold' }}>Home</Link>
        <span style={{ color: '#222', margin: '0 10px' }}>›</span>
        <span style={{ color: '#555' }}>{isEdit ? 'Edit Product' : 'Create Product'}</span>
      </nav>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* PUBLISHED TOGGLE */}
        <div style={sectionBox}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
             <div>
                <div style={{ fontWeight: 'bold', fontSize: '16px' }}>Status</div>
                <div style={{ fontSize: '12px', color: '#444' }}>Visible in public catalog</div>
             </div>
             <div 
               onClick={() => setForm({...form, isPublished: !form.isPublished})}
               style={toggleBg(form.isPublished)}
             >
                <div style={toggleCircle(form.isPublished)} />
             </div>
          </div>
        </div>

        <div style={sectionBox}>
          <div style={sectionHeader}>Product Information</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <label style={labelStyle}>Title <input value={form.title} onChange={e => setForm({...form, title: e.target.value})} style={inputStyle} required /></label>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
               <label style={labelStyle}>Price ($) <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} style={inputStyle} required /></label>
               <label style={labelStyle}>Stock <input type="number" value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} style={inputStyle} required /></label>
            </div>

            <label style={labelStyle}>Category
              <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} style={inputStyle}>
                {['beauty', 'fragrances', 'furniture', 'groceries', 'home-decoration', 'kitchen-accessories', 'laptops', 'mens-shirts', 'mens-shoes', 'mens-watches', 'mobile-accessories', 'skin-care', 'smartphones', 'tablets', 'tops', 'vehicle'].map(c => (
                  <option key={c} value={c}>{c.toUpperCase()}</option>
                ))}
              </select>
            </label>

            <label style={labelStyle}>Description <textarea value={form.description} onChange={e => setForm({...form, description: e.target.value})} style={{ ...inputStyle, minHeight: '100px' }} required /></label>
          </div>
        </div>

        <div style={sectionBox}>
          <div style={sectionHeader}>🖼️ Image Preview</div>
          <input type="file" ref={fileInputRef} onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) setForm({...form, thumbnail: URL.createObjectURL(file)});
          }} style={{ display: 'none' }} accept="image/*" />
          <div onClick={() => fileInputRef.current?.click()} style={uploadBox}>
            <img src={form.thumbnail} style={{ width: '100%', height: '100%', objectFit: 'contain' }} alt="preview" />
          </div>
        </div>

        <button type="submit" style={submitBtn}>{isEdit ? 'SAVE CHANGES' : 'PUBLISH TO STORE'}</button>
      </form>
    </div>
  );
};

const sectionBox = { background: '#0a0a0a', padding: '25px', borderRadius: '20px', border: '1px solid #111' };
const sectionHeader = { color: '#006fee', fontSize: '12px', fontWeight: 'bold', marginBottom: '20px' };
const inputStyle = { width: '100%', padding: '14px', background: '#000', border: '1px solid #222', borderRadius: '10px', color: '#fff', marginTop: '8px', boxSizing: 'border-box' as const };
const labelStyle = { fontSize: '13px', color: '#444' };
const uploadBox: React.CSSProperties = { width: '120px', height: '120px', background: '#000', borderRadius: '20px', border: '2px dashed #222', cursor: 'pointer', overflow: 'hidden' };
const submitBtn = { padding: '20px', background: '#006fee', color: '#fff', border: 'none', borderRadius: '15px', fontWeight: 'bold', cursor: 'pointer' };

// Toggle Styles
const toggleBg = (active: boolean): React.CSSProperties => ({
  width: '50px', height: '26px', background: active ? '#006fee' : '#222', borderRadius: '13px', 
  position: 'relative', cursor: 'pointer', transition: '0.3s'
});
const toggleCircle = (active: boolean): React.CSSProperties => ({
  width: '20px', height: '20px', background: '#fff', borderRadius: '50%',
  position: 'absolute', top: '3px', left: active ? '27px' : '3px', transition: '0.3s'
});