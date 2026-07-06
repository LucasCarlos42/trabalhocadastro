// src/pages/Cadastro.jsx
import React, { useState } from 'react';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

function Cadastro() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [nome, setNome] = useState('');
  const [sobrenome, setSobrenome] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  
  const navigate = useNavigate();

  const handleCadastro = async (e) => {
    e.preventDefault();
    try {
      // Cria a credencial de acesso no Authentication
      const userCredential = await createUserWithEmailAndPassword(auth, email, senha);
      const user = userCredential.user;

      // Utiliza o UID gerado para criar um documento no Firestore com o mesmo ID
      await setDoc(doc(db, "usuarios", user.uid), {
        uid: user.uid,
        nome: nome,
        sobrenome: sobrenome,
        dataNascimento: dataNascimento,
        email: email
      });

      alert("Usuário forjado com sucesso!");
      navigate('/'); // Redireciona para o login após o sucesso

    } catch (error) {
      console.error("Erro ao registrar: ", error);
      alert("Houve uma falha ao tentar criar o registro.");
    }
  };

  return (
    <div style={{ padding: '40px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Novo Cadastro</h2>
      <form onSubmit={handleCadastro} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="text" placeholder="Nome" required
          value={nome} onChange={(e) => setNome(e.target.value)} 
        />
        <input 
          type="text" placeholder="Sobrenome" required
          value={sobrenome} onChange={(e) => setSobrenome(e.target.value)} 
        />
        <input 
          type="date" placeholder="Data de Nascimento" required
          value={dataNascimento} onChange={(e) => setDataNascimento(e.target.value)} 
        />
        <input 
          type="email" placeholder="E-mail" required
          value={email} onChange={(e) => setEmail(e.target.value)} 
        />
        <input 
          type="password" placeholder="Senha" required
          value={senha} onChange={(e) => setSenha(e.target.value)} 
        />
        <button type="submit" style={{ padding: '10px', cursor: 'pointer' }}>
          Cadastrar Usuário
        </button>
      </form>
    </div>
  );
}

export default Cadastro;