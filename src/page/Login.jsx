// src/pages/Login.tsx
import { useState } from 'react';
import axios from 'axios';

function Login() {
  const [token, setToken] = useState('');


  const handleLogin = async () => {
    try {
        const body = {token}
      const resposta = await axios.post('http://localhost:3000/logar', body)
      console.log(resposta)
    } catch (error) {
      console.error('Erro no login:', error);
    } 
  };

  return (
    <div style={{ maxWidth: 400, margin: '0 auto', padding: 20 }}>
      <h2>Login</h2>
      <form >

        <div>
          <label>Token:</label>
          <input
            type="text"
            value={token}
            onChange={(e) => setToken(e.target.value)}
            required
            style={{ width: '100%', padding: 8, marginBottom: 10 }}
          />
        </div>
        
        <button 
            type="button" onClick={handleLogin}  style={{ padding: '8px 16px' }}>
                enviar
        </button>
      </form>
    </div>
  );
}

export default Login;
