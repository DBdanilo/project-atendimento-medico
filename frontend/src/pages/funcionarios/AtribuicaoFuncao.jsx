import React, { useState } from 'react';
import './Funcionarios.css';

const funcoes = [
  { label: 'Atendente', value: 'atendente', acessos: ['Atendimento', 'Triagem'] },
  { label: 'Técnico de Enfermagem', value: 'tecnico', acessos: ['Triagem', 'Painel'] },
  { label: 'Médico', value: 'medico', acessos: ['Atendimento', 'Painel', 'Triagem'] }
];

export default function AtribuicaoFuncao() {
  const [funcionario, setFuncionario] = useState('');
  const [funcao, setFuncao] = useState('');
  const [acessos, setAcessos] = useState([]);

  function handleFuncaoChange(e) {
    const f = funcoes.find(f => f.value === e.target.value);
    setFuncao(e.target.value);
    setAcessos(f ? f.acessos : []);
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: Integrar com API para atribuir função e acessos
    alert('Função atribuída!');
  }

  return (
    <form className="atribuicao-funcao" onSubmit={handleSubmit}>
      <h2>Atribuir Função e Acessos</h2>
      <input placeholder="Nome do Funcionário" value={funcionario} onChange={e => setFuncionario(e.target.value)} required />
      <select value={funcao} onChange={handleFuncaoChange} required>
        <option value="">Selecione a função</option>
        {funcoes.map(f => <option key={f.value} value={f.value}>{f.label}</option>)}
      </select>
      <div>
        <strong>Acessos:</strong> {acessos.join(', ')}
      </div>
      <button type="submit">Atribuir</button>
    </form>
  );
}
