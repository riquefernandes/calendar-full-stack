import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [contatos, setContatos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const [nome, setNome] = useState("");
  const [numero, setNumero] = useState("");
  const [endereco, setEndereco] = useState("");
  const [observacoes, setObservacoes] = useState("");

  const fetchContatos = () => {
    fetch("http://localhost:3000/contatos")
      .then((response) => response.json())
      .then((data) => setContatos(data.data))
      .catch((error) => console.error("Erro ao buscar contatos:", error));
  };

  useEffect(() => {
    fetchContatos();
  }, []);

  const handleEdit = (contato) => {
    setEditingId(contato.id);
    setNome(contato.nome);
    setNumero(contato.numero);
    setEndereco(contato.endereco);
    setObservacoes(contato.observacoes);
  };

  const handleDelete = (id) => {
    fetch(`http://localhost:3000/contatos/${id}`, {
      method: "DELETE",
    })
      .then(() => {
        fetchContatos();
        setMessage("Contato deletado com sucesso!");
        setTimeout(() => setMessage(""), 3000);
      })
      .catch((error) => console.error("Erro ao deletar contato:", error));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const contatoData = { nome, numero, endereco, observacoes };

    if (editingId) {
      fetch(`http://localhost:3000/contatos/${editingId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contatoData),
      })
        .then(() => {
          fetchContatos();
          setMessage("Contato atualizado com sucesso!");
          setTimeout(() => setMessage(""), 3000);
          setEditingId(null);
          setNome("");
          setNumero("");
          setEndereco("");
          setObservacoes("");
        })
        .catch((error) => console.error("Erro ao atualizar contato:", error));
    } else {
      fetch("http://localhost:3000/contatos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contatoData),
      })
        .then(() => {
          fetchContatos();
          setMessage("Contato criado com sucesso!");
          setTimeout(() => setMessage(""), 3000);
          setNome("");
          setNumero("");
          setEndereco("");
          setObservacoes("");
        })
        .catch((error) => console.error("Erro ao criar contato:", error));
    }
  };

  return (
    <div className="App">
      <h1>Minha Agenda de Contatos</h1>

      {message && <p className="feedback">{message}</p>}

      <form onSubmit={handleSubmit}>
        <h2>{editingId ? "Editando Contato" : "Adicionar Novo Contato"}</h2>
        <input
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Número"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />
        <input
          type="text"
          placeholder="Endereço"
          value={endereco}
          onChange={(e) => setEndereco(e.target.value)}
        />
        <textarea
          placeholder="Observações"
          value={observacoes}
          onChange={(e) => setObservacoes(e.target.value)}
        ></textarea>
        <button type="submit">{editingId ? "Atualizar" : "Salvar"}</button>
      </form>

      <h2>Contatos Salvos</h2>
      <div id="lista-contatos">
        {contatos.map((contato) => (
          <div key={contato.id} className="contato">
            <h3>{contato.nome}</h3>
            <p>
              <strong>Número:</strong> {contato.numero}
            </p>
            <p>
              <strong>Endereço:</strong> {contato.endereco}
            </p>
            <p>
              <strong>Observações:</strong> {contato.observacoes}
            </p>

            <button onClick={() => handleEdit(contato)}>Editar</button>
            <button onClick={() => handleDelete(contato.id)}>Excluir</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
