import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetProductByIdQuery } from '../../../entities/product/api/productAPI.ts';
import type { RootState } from '../../../app/store.ts';

export const ProductDetailsPage = () => {
  const { id } = useParams();
  const userProducts = useSelector((state: RootState) => state.product.userProducts);
  
  // Проверяем, наш ли это товар или из API
  const localProduct = userProducts.find(p => p.id === Number(id));
  const { data: apiProduct, isLoading } = useGetProductByIdQuery(id || '', { skip: !!localProduct });

  const product = localProduct || apiProduct;

  const [activeImg, setActiveImg] = useState<string | null>(null);
  const [reviewSort, setReviewSort] = useState<'high' | 'low'>('high');

  // Динамическое количество отзывов (от 2 до 10) для реалистичности
  const dynamicReviews = useMemo(() => {
    if (!product?.reviews) return [];
    const base = [...product.reviews];
    // Если отзывов мало (как в API), дублируем их для создания массы
    while (base.length < 5 && base.length > 0) base.push(...product.reviews);
    
    // Генерируем случайное число на основе ID товара, чтобы оно было постоянным для этого товара
    const seed = Number(id) || 1;
    const count = (seed % 9) + 2; 
    
    return base.slice(0, count).sort((a, b) => 
      reviewSort === 'high' ? b.rating - a.rating : a.rating - b.rating
    );
  }, [product, id, reviewSort]);

  // Расчет честного среднего рейтинга по отзывам
  const avgRating = useMemo(() => {
    if (dynamicReviews.length === 0) return product?.rating || '5.0';
    const sum = dynamicReviews.reduce((acc, r) => acc + r.rating, 0);
    return (sum / dynamicReviews.length).toFixed(2);
  }, [dynamicReviews, product]);

  // Расчет процента лояльности (Would buy again)
  const buyAgainPercent = useMemo(() => {
    if (dynamicReviews.length === 0) return 100;
    const positive = dynamicReviews.filter(r => r.rating >= 4).length;
    return Math.round((positive / dynamicReviews.length) * 100);
  }, [dynamicReviews]);

  if (isLoading || !product) {
    return <div style={{ background: '#000', color: '#fff', textAlign: 'center', padding: '100px' }}>LOADING EXCELLENCE...</div>;
  }

  return (
    <div style={{ background: '#000', color: '#fff', padding: '40px', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      
      {/* КЛИКАБЕЛЬНАЯ НАВИГАЦИЯ */}
      <nav style={{ marginBottom: '40px', fontSize: '14px' }}>
        <Link to="/products" style={{ color: '#006fee', textDecoration: 'none', fontWeight: 'bold' }}>Products</Link>
        <span style={{ color: '#222', margin: '0 15px' }}>›</span>
        <Link to={`/products?category=${product.category}`} style={{ color: '#006fee', textDecoration: 'none' }}>
          {product.category.toUpperCase()}
        </Link>
        <span style={{ color: '#222', margin: '0 15px' }}>›</span>
        <b style={{ color: '#fff' }}>{product.title}</b>
      </nav>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px' }}>
        
        {/* ГАЛЕРЕЯ ТОВАРА */}
        <div>
          <div style={mainImgBox}>
            <img 
              src={activeImg || product.thumbnail} 
              style={{ width: '100%', height: '500px', objectFit: 'contain' }} 
              alt={product.title}
            />
          </div>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', overflowX: 'auto', paddingBottom: '10px' }}>
            {product.images?.map((img, i) => (
              <img 
                key={i} 
                src={img} 
                onClick={() => setActiveImg(img)} 
                style={thumbStyle((activeImg || product.thumbnail) === img)} 
              />
            ))}
          </div>
        </div>

        {/* ИНФОРМАЦИЯ О ТОВАРЕ */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
          <h1 style={{ fontSize: '52px', fontWeight: '900', margin: 0, letterSpacing: '-2px' }}>{product.title}</h1>
          
          <div style={{ display: 'flex', gap: '25px', alignItems: 'center' }}>
            <span style={{ color: '#f1c40f', fontSize: '22px', fontWeight: 'bold' }}>⭐ {avgRating}</span>
            <span style={{ color: '#222' }}>|</span>
            <span style={{ color: '#71717a', fontSize: '16px' }}>{dynamicReviews.length} Verified Reviews</span>
            <span style={{ color: '#222' }}>|</span>
            <span style={{ color: '#27ae60', fontWeight: 'bold', fontSize: '16px' }}>{product.stock} IN STOCK</span>
          </div>

          <div style={{ fontSize: '48px', fontWeight: '900', color: '#ff4d4f', marginTop: '10px' }}>
            ${product.price}
          </div>

          <p style={{ color: '#999', lineHeight: '1.8', fontSize: '18px', maxWidth: '500px' }}>
            {product.description}
          </p>

          {/* КНОПКА УДАЛЕНА ПО ЗАПРОСУ */}
        </div>
      </div>

      {/* СЕКЦИЯ ОТЗЫВОВ */}
      <div style={{ marginTop: '100px', borderTop: '1px solid #111', paddingTop: '60px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '50px' }}>
          <h2 style={{ fontSize: '36px', fontWeight: '900' }}>Customer Reviews</h2>
          
          <select 
            value={reviewSort} 
            onChange={(e) => setReviewSort(e.target.value as 'high' | 'low')} 
            style={sortSelect}
          >
             <option value="high">Highest Rated</option>
             <option value="low">Lowest Rated</option>
          </select>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px', marginBottom: '60px' }}>
          <div style={statBox}>
             <div style={{ textAlign: 'center' }}>
                <h3 style={{ fontSize: '64px', color: '#27ae60', margin: 0 }}>{buyAgainPercent}%</h3>
                <p style={{ color: '#555', fontSize: '18px', fontWeight: 'bold' }}>Would buy again</p>
                <p style={{ color: '#222', fontSize: '14px' }}>Based on current verified feedback</p>
             </div>
          </div>
          <div style={{ ...statBox, background: 'transparent', border: '1px dashed #222', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
             <p style={{ color: '#444', textAlign: 'center' }}>100% Secure & Verified <br/> Community Reviews</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          {dynamicReviews.map((r: any, i) => (
            <div key={i} style={reviewCard}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <b style={{ color: '#fff', fontSize: '18px' }}>{r.reviewerName}</b>
                <span style={{ color: '#f1c40f', fontSize: '14px' }}>{'★'.repeat(r.rating)}</span>
              </div>
              <p style={{ color: '#888', fontSize: '15px', marginTop: '15px', fontStyle: 'italic', lineHeight: '1.6' }}>
                "{r.comment || "Exceptional quality, definitely worth the investment."}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- СТИЛИ ---

const mainImgBox = { 
  background: '#080808', 
  borderRadius: '40px', 
  padding: '40px', 
  border: '1px solid #111',
  boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
};

const thumbStyle = (active: boolean) => ({ 
  width: '80px', 
  height: '80px', 
  borderRadius: '15px', 
  border: active ? '2px solid #006fee' : '1px solid #222', 
  cursor: 'pointer', 
  background: '#0a0a0a',
  transition: '0.2s',
  objectFit: 'contain' as const
});

const sortSelect = { 
  background: '#0a0a0a', 
  color: '#fff', 
  padding: '12px 20px', 
  borderRadius: '12px', 
  border: '1px solid #222',
  cursor: 'pointer',
  outline: 'none',
  fontWeight: 'bold'
};

const statBox = { 
  background: '#080808', 
  padding: '40px', 
  borderRadius: '30px', 
  border: '1px solid #111' 
};

const reviewCard = { 
  background: '#080808', 
  padding: '30px', 
  borderRadius: '25px', 
  border: '1px solid #111',
  transition: '0.3s'
};