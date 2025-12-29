import { useMemo } from 'react';
import { useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom';
import type { RootState } from '../../../app/store.ts';
import { useGetProductsQuery } from '../../../entities/product/api/productAPI.ts';
import { ProductCard } from '../../../entities/product/ui/ProductCard.tsx';

type SortType = 'popular' | 'rating' | 'price-asc' | 'price-desc';

export const ProductList = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Извлекаем параметры из URL для сохранения состояния при навигации
  const category = searchParams.get('category') || 'all';
  const sort = (searchParams.get('sort') as SortType) || 'popular';
  const query = searchParams.get('search') || '';
  const page = Number(searchParams.get('page')) || 1;

  const { data: apiData, isLoading } = useGetProductsQuery(100);
  const userProducts = useSelector((state: RootState) => state.product.userProducts);
  
  const itemsPerPage = 9;

  // 1. Формируем список категорий для сайдбара
  const categories = useMemo(() => {
    const apiCats = apiData?.products.map(p => p.category) || [];
    // Добавляем системные категории: "Все" и "Созданные"
    return ['all', 'created', ...Array.from(new Set(apiCats))];
  }, [apiData]);

  // 2. ГЛАВНАЯ ЛОГИКА: ФИЛЬТРАЦИЯ, СОРТИРОВКА И ПУБЛИКАЦИЯ
  const processedProducts = useMemo(() => {
    let list = [];

    // Реализация логики публикации (isPublished):
    // Если мы в табе 'created', показываем админу ВСЕ его товары (включая черновики)
    // В остальных случаях показываем товары из API + только ОПУБЛИКОВАННЫЕ товары пользователя
    if (category === 'created') {
      list = [...userProducts];
    } else {
      const publishedUserProducts = userProducts.filter(p => p.isPublished !== false);
      list = [...(apiData?.products || []), ...publishedUserProducts];

      if (category !== 'all') {
        list = list.filter(p => p.category === category);
      }
    }

    // Фильтр по поисковому запросу
    if (query) {
      list = list.filter(p => p.title.toLowerCase().includes(query.toLowerCase()));
    }

    // Сортировка по выбранному типу
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'rating') list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    if (sort === 'popular') list.sort((a, b) => (b.stock || 0) - (a.stock || 0));

    return list;
  }, [apiData, userProducts, category, query, sort]);

  // 3. Расчет пагинации (9 товаров на страницу)
  const totalPages = Math.ceil(processedProducts.length / itemsPerPage);
  const startIndex = (page - 1) * itemsPerPage;
  const currentItems = processedProducts.slice(startIndex, startIndex + itemsPerPage);

  // Вспомогательная функция для обновления URL-параметров
  const updateParams = (newParams: Record<string, string>) => {
    const params = Object.fromEntries(searchParams.entries());
    setSearchParams({ ...params, ...newParams });
  };

  if (isLoading) {
    return (
      <div style={{ color: '#fff', textAlign: 'center', padding: '100px', background: '#000', height: '100vh' }}>
        <h2 style={{ letterSpacing: '2px' }}>LOADING EXCELLENCE...</h2>
      </div>
    );
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '40px', background: '#000', color: '#fff', minHeight: '100vh' }}>
      
      {/* SIDEBAR (Навигация по категориям) */}
      <aside style={{ padding: '20px', borderRight: '1px solid #111', position: 'sticky', top: '70px', height: 'fit-content' }}>
        <h3 style={{ fontSize: '11px', color: '#444', letterSpacing: '1.5px', marginBottom: '25px', fontWeight: '800' }}>CATEGORIES</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {categories.map(cat => (
            <button 
              key={cat} 
              onClick={() => updateParams({ category: cat, page: '1' })}
              style={catBtnStyle(category === cat)}
            >
              {cat === 'created' ? 'CREATED PRODUCTS ✨' : cat.toUpperCase().replace('-', ' ')}
            </button>
          ))}
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main style={{ padding: '20px 0' }}>
        
        {/* FILTERS & SEARCH BAR */}
        <div style={filterBar}>
          <div style={searchWrapper}>
            <span style={{ color: '#444', fontSize: '18px' }}>🔍</span>
            <input 
              placeholder="Search in catalog..." 
              value={query}
              onChange={(e) => updateParams({ search: e.target.value, page: '1' })}
              style={searchInput}
            />
          </div>

          <select 
            value={sort} 
            onChange={(e) => updateParams({ sort: e.target.value })}
            style={selectStyle}
          >
            <option value="popular">По популярности</option>
            <option value="rating">По положительным отзывам</option>
            <option value="price-asc">По цене (дешевле)</option>
            <option value="price-desc">По цене (дороже)</option>
          </select>
        </div>

        {/* PRODUCTS GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '25px' }}>
          {currentItems.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* PAGINATION UI */}
        {totalPages > 1 && (
          <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '60px', paddingBottom: '40px' }}>
            {Array.from({ length: totalPages }, (_, i) => (
              <button 
                key={i} 
                onClick={() => updateParams({ page: String(i + 1) })}
                style={pageBtnStyle(page === i + 1)}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}

        {/* EMPTY STATE */}
        {currentItems.length === 0 && (
          <div style={{ textAlign: 'center', padding: '100px', color: '#444' }}>
            <h3 style={{ fontWeight: '400' }}>No products found in this section.</h3>
            <button onClick={() => updateParams({ category: 'all', search: '', page: '1' })} style={{ color: '#006fee', background: 'none', border: 'none', cursor: 'pointer', marginTop: '10px', fontWeight: 'bold' }}>
              Clear all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

// --- STYLES (PREMIUM DARK UI) ---

const catBtnStyle = (active: boolean): React.CSSProperties => ({
  textAlign: 'left',
  padding: '12px 15px',
  borderRadius: '12px',
  background: active ? '#006fee' : 'transparent',
  color: active ? '#fff' : '#555',
  border: 'none',
  cursor: 'pointer',
  fontSize: '13px',
  fontWeight: '600',
  transition: '0.3s cubic-bezier(0.4, 0, 0.2, 1)'
});

const filterBar: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '40px',
  gap: '20px'
};

const searchWrapper: React.CSSProperties = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  background: '#0a0a0a',
  padding: '0 18px',
  borderRadius: '14px',
  border: '1px solid #111',
  transition: 'border-color 0.3s'
};

const searchInput: React.CSSProperties = {
  width: '100%',
  background: 'transparent',
  border: 'none',
  color: '#fff',
  padding: '14px',
  outline: 'none',
  fontSize: '15px'
};

const selectStyle: React.CSSProperties = {
  background: '#0a0a0a',
  color: '#fff',
  padding: '14px 24px',
  borderRadius: '14px',
  border: '1px solid #111',
  cursor: 'pointer',
  outline: 'none',
  fontWeight: '600',
  fontSize: '14px'
};

const pageBtnStyle = (active: boolean): React.CSSProperties => ({
  width: '48px',
  height: '48px',
  borderRadius: '14px',
  border: '1px solid #111',
  background: active ? '#006fee' : '#0a0a0a',
  color: '#fff',
  fontWeight: 'bold',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
  boxShadow: active ? '0 10px 20px rgba(0, 111, 238, 0.2)' : 'none'
});