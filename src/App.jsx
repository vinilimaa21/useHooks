import { useEffect, useState } from 'react';

function Cadastro() {
  const [tarefas, setTarefas] = useState(() => {
    const tarefasSalvas = localStorage.getItem('tarefas');

    try {
      return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
    } catch {
      return [];
    }
  });

  const [texto, setTexto] = useState('');

  useEffect(() => {
    localStorage.setItem('tarefas', JSON.stringify(tarefas));
  }, [tarefas]);

  function adicionar(e) {
    e.preventDefault();

    if (!texto.trim()) return;

    setTarefas((tarefasAtuais) => [
      ...tarefasAtuais,
      { texto: texto.trim() },
    ]);

    setTexto('');
  }

  function remover(index) {
    setTarefas((tarefasAtuais) =>
      tarefasAtuais.filter((_, i) => i !== index)
    );
  }

  return (
    <div className="card shadow-sm p-4 mt-4">
      <h2 className="text-primary mb-3">
        Gerenciador de Tarefas
      </h2>

      <form onSubmit={adicionar}>
        <input
          type="text"
          placeholder="Digite uma nova tarefa..."
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
        />

        <button type="submit">Adicionar</button>
      </form>

      <ul>
        {tarefas.map((item, index) => (
          <li key={index}>
            {item.texto}

            <button type="button" onClick={() => remover(index)}>
              Remover
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function App() {
  return <Cadastro />;
}

export default App;
