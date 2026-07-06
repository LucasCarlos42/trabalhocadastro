// src/pages/Login.jsx
import React, { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate, Link } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erroMensagem, setErroMensagem] = useState('');
  
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setErroMensagem(''); // Limpa mensagens anteriores no início de uma nova tentativa

    try {
      await signInWithEmailAndPassword(auth, email, senha);
      // Caso a promessa seja resolvida, o acesso é garantido
      navigate('/principal');
    } catch (error) {
      // Se a promessa for rejeitada, a narrativa exige que avisemos o usuário
      setErroMensagem('Usuário não está cadastrado ou credenciais incorretas.');
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto', textAlign: 'center' }}>
      <h2>Acesso ao Sistema</h2>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" placeholder="E-mail" required
          value={email} onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          type="password" placeholder="Senha" required
          value={senha} onChange={(e) => setSenha(e.target.value)} 
        />
        
        {erroMensagem && (
          <div style={{ color: 'red', fontWeight: 'bold', marginTop: '10px' }}>
            {erroMensagem}
          </div>
        )}

        <button type="submit" style={{ padding: '10px', cursor: 'pointer', marginTop: '10px' }}>
          Acessar
        </button>
      </form>
      
      <p style={{ marginTop: '20px' }}>
        Ainda não tem conta? <Link to="/cadastro">Cadastre-se aqui</Link>.
      </p>
    </div>
  );
}

export default Login;