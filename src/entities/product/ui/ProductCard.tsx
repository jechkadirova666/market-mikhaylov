import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { deleteProduct } from '../model/productSlice.ts';
import type { RootState } from '../../../app/store.ts';
import type { Product } from '../model/types.ts';

export const ProductCard = ({ product }: { product: Product }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const isAuth = useSelector((state: RootState) => state.auth.isAuth);

  const reviewsCount = product.reviews?.length || 0;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Удалить товар безвозвратно?')) {
      dispatch(deleteProduct(product.id));
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/edit/${product.id}`);
  };

  return (
    <div 
      className="premium-card"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigate(`/products/${product.id}`)}
      style={{
        ...cardStyle,
        opacity: product.isPublished === false ? 0.6 : 1 // Затемняем неопубликованные в админке
      }}
    >
      {isAuth && isHovered && (
        <div style={adminOverlayCenter}>
          <button onClick={handleEdit} style={iconBtn('#faad14')}>✏️</button>
          <button onClick={handleDelete} style={iconBtn('#ff4d4f')}>🗑️</button>
        </div>
      )}

      <div style={cardHeader}>
        <span style={{ color: '#f1c40f', fontWeight: 'bold' }}>⭐ {product.rating || '5.0'}</span>
        <span style={{ color: '#555' }}>💬 {reviewsCount} reviews</span>
      </div>

      <div style={imgContainer}>
        <img src={product.thumbnail} alt={product.title} style={imgStyle} />
      </div>

      <div style={{ padding: '15px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
          <span style={{ fontSize: '20px', fontWeight: '900', color: '#fff' }}>${product.price}</span>
          <span style={{ fontSize: '11px', color: '#27ae60', fontWeight: 'bold' }}>{product.stock} IN STOCK</span>
        </div>
        <h3 style={titleStyle}>{product.title}</h3>
        
        {/* ПУНКТ: Кнопка теперь ведет на редактирование */}
        <button 
          onClick={handleEdit}
          style={manageBtn}
        >
          {product.isPublished === false ? 'EDIT DRAFT' : 'MANAGE PRODUCT'}
        </button>
      </div>
    </div>
  );
};

const cardStyle: React.CSSProperties = { background: '#0a0a0a', borderRadius: '24px', border: '1px solid #111', cursor: 'pointer', position: 'relative', overflow: 'hidden' };
const adminOverlayCenter: React.CSSProperties = { position: 'absolute', top: '20px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '12px', zIndex: 10 };
const iconBtn = (bg: string) => ({ background: bg, border: 'none', borderRadius: '10px', width: '40px', height: '40px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px' });
const cardHeader = { display: 'flex', justifyContent: 'space-between', padding: '12px 18px', fontSize: '12px' };
const imgContainer = { background: '#111', height: '200px', display: 'flex', justifyContent: 'center', alignItems: 'center' };
const imgStyle = { maxWidth: '80%', maxHeight: '80%', objectFit: 'contain' as const };
const titleStyle = { fontSize: '15px', color: '#71717a', margin: '0', height: '2.8em', overflow: 'hidden' };
const manageBtn: React.CSSProperties = { width: '100%', padding: '12px', background: '#006fee', color: '#fff', border: 'none', borderRadius: '10px', fontWeight: 'bold', fontSize: '11px', marginTop: '10px', cursor: 'pointer' };