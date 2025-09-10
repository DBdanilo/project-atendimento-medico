import React from 'react';
import './Funcionarios.css';
import CadastroFuncionario from './CadastroFuncionario';
import BuscaFuncionario from './BuscaFuncionario';
import AtribuicaoFuncao from './AtribuicaoFuncao';

export default function Funcionarios() {
  return (
    <div className="funcionarios-container">
      <h1>Gestão de Funcionários</h1>
      <CadastroFuncionario />
      <BuscaFuncionario />
      <AtribuicaoFuncao />
    </div>
  );
}
