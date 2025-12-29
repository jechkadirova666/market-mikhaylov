import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../../features/auth/model/authSlice.ts';

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [pass, setPass] = useState('');

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '80vh' }}>
      <div style={{ background: '#0a0a0a', width: '380px', padding: '40px', borderRadius: '25px', border: '1px solid #111', textAlign: 'center' }}>
        <h2 style={{ fontSize: '24px', marginBottom: '30px' }}>Вход в систему</h2>
        <div style={{ marginBottom: '20px', textAlign: 'left' }}>
          <label style={{ fontSize: '13px', color: '#555' }}>Имя пользователя *</label>
          <input value="admin" disabled style={inpStyle} />
        </div>
        <div style={{ marginBottom: '30px', textAlign: 'left' }}>
          <label style={{ fontSize: '13px', color: '#555' }}>Пароль *</label>
          <input 
            type="password" 
            value={pass} 
            onChange={(e) => setPass(e.target.value)} 
            style={{ ...inpStyle, border: '1px solid #006fee' }} 
          />
        </div>
        <div style={{ display: 'flex', gap: '15px' }}>
          <button onClick={() => { if(pass === 'admin123') { dispatch(login()); navigate('/products'); }}} style={blueBtn}>ВОЙТИ</button>
          <button onClick={() => navigate(-1)} style={grayBtn}>Отмена</button>
        </div>
        <div style={hintBox}>
          <p>Тестовые данные:</p>
          <p>Логин: admin / Пароль: admin123</p>
        </div>
      </div>
    </div>
  );
};

const inpStyle = { width: '100%', padding: '12px', background: '#000', border: '1px solid #222', borderRadius: '10px', color: '#fff', marginTop: '5px', boxSizing: 'border-box' as const };
const blueBtn = { flex: 1, padding: '15px', background: '#006fee', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' };
const grayBtn = { flex: 1, padding: '15px', background: '#222', color: '#fff', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' };
const hintBox = { marginTop: '30px', padding: '15px', background: '#050505', borderRadius: '15px', fontSize: '12px', color: '#444' };