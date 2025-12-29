import { useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import type { RootState } from '../../../app/store.ts';

export const Header = () => {
  const isAuth = useSelector((state: RootState) => state.auth.isAuth);
  const navigate = useNavigate();

  return (
    <header style={headerStyle}>
      <Link to="/" style={logoStyle}>PRODUCT<span style={{ color: '#006fee' }}>LAB</span></Link>
      
      {/* ПУНКТ 7: Убрали ссылки из центра, добавили кнопки справа */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        {isAuth && (
          <Link to="/create" style={plusBtnStyle} title="Создать продукт">+</Link>
        )}
        
        <button 
          onClick={() => navigate('/login')}
          style={authBtnStyle(isAuth)}
        >
          {isAuth ? 'Admin' : 'Войти'}
        </button>
      </div>
    </header>
  );
};

const headerStyle: React.CSSProperties = {
  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
  padding: '0 40px', height: '70px', background: '#000', borderBottom: '1px solid #111',
  position: 'sticky', top: 0, zIndex: 1000
};
const logoStyle = { textDecoration: 'none', color: '#fff', fontWeight: 'bold', fontSize: '1.4rem' };
const plusBtnStyle = { 
  display: 'flex', justifyContent: 'center', alignItems: 'center',
  width: '35px', height: '35px', borderRadius: '8px', background: '#111', 
  color: '#fff', textDecoration: 'none', fontSize: '20px', border: '1px solid #222' 
};
const authBtnStyle = (isAuth: boolean) => ({
  padding: '8px 20px', borderRadius: '8px', border: 'none',
  background: isAuth ? '#006fee' : '#111', color: '#fff', cursor: 'pointer', fontWeight: 'bold'
});