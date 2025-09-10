import React, { useState } from 'react';
import './Funcionarios.css';

export default function CadastroFuncionario() {
  const [form, setForm] = useState({ nome: '', nascimento: '', cpf: '' });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    // TODO: Integrar com API para cadastrar funcionário
    alert('Funcionário cadastrado!');
  }

  return (
    <form className="cadastro-funcionario" onSubmit={handleSubmit}>
      <h2>Cadastrar Funcionário</h2>
      <input name="nome" placeholder="Nome" value={form.nome} onChange={handleChange} required />
      <input name="nascimento" type="date" value={form.nascimento} onChange={handleChange} required />
      <input name="cpf" placeholder="CPF" value={form.cpf} onChange={handleChange} required />
      <button type="submit">Cadastrar</button>
    </form>
  );
}
