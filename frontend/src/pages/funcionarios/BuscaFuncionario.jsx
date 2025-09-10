import React, { useState } from 'react';
import './Funcionarios.css';

export default function BuscaFuncionario() {
  const [busca, setBusca] = useState({ nome: '', nascimento: '', cpf: '' });
  const [resultados, setResultados] = useState([]);

  function handleChange(e) {
    setBusca({ ...busca, [e.target.name]: e.target.value });
  }

  function handleBuscar(e) {
    e.preventDefault();
    // TODO: Integrar com API para buscar funcionários
    setResultados([
      { nome: 'Exemplo', nascimento: '1990-01-01', cpf: '000.000.000-00', funcao: 'atendente' }
    ]);
  }

  return (
    <div className="busca-funcionario">
      <h2>Buscar Funcionário</h2>
      <form onSubmit={handleBuscar}>
        <input name="nome" placeholder="Nome" value={busca.nome} onChange={handleChange} />
        <input name="nascimento" type="date" value={busca.nascimento} onChange={handleChange} />
        <input name="cpf" placeholder="CPF" value={busca.cpf} onChange={handleChange} />
        <button type="submit">Buscar</button>
      </form>
      <ul>
        {resultados.map((f, i) => (
          <li key={i}>{f.nome} - {f.nascimento} - {f.cpf} - {f.funcao}</li>
        ))}
      </ul>
    </div>
  );
}
