// src/pages/Principal.jsx
import React, { useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

function Principal() {
  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        // O usuário está validado. Agora, buscamos o pergaminho de dados dele no Firestore.
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setDadosUsuario(docSnap.data());
        } else {
          console.log("Nenhum dado adicional encontrado no banco.");
        }
        setCarregando(false);
      } else {
        // Se a entidade não for reconhecida, o salão é esvaziado e a visão volta ao portão.
        navigate('/');
      }
    });

    // Limpa o observador quando o componente for desmontado da cena
    return () => unsubscribe();
  }, [navigate]);

  const handleSair = async () => {
    await signOut(auth);
    navigate('/');
  };

  if (carregando) {
    return <div style={{ padding: '40px', textAlign: 'center' }}>Sincronizando dados...</div>;
  }

  return (
    <div style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
      <h1>Painel Principal</h1>
      
      {dadosUsuario ? (
        <div style={{ 
          border: '1px solid #ccc', 
          padding: '20px', 
          marginTop: '20px',
          backgroundColor: '#f9f9f9' 
        }}>
          <h2>Bem-vindo(a), {dadosUsuario.nome}!</h2>
          <p><strong>Nome Completo:</strong> {dadosUsuario.nome} {dadosUsuario.sobrenome}</p>
          <p><strong>Data de Nascimento:</strong> {dadosUsuario.dataNascimento}</p>
        </div>
      ) : (
        <p>Dados do perfil não encontrados.</p>
      )}

      <button onClick={handleSair} style={{ marginTop: '30px', padding: '10px' }}>
        Encerrar Sessão
      </button>
    </div>
  );
}

export default Principal;