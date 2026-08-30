import { useState } from 'react';
import './App.css';

function App() {
    const [titulo, setTitulo] = useState('');
    const [autor, setAutor] = useState('');
    const [ano, setAno] = useState('');
    const [categoria, setCategoria] = useState('Ficção');
    const [disponivel, setDisponivel] = useState(true);

    const [termoBusca, setTermoBusca] = useState('');
    const [livros, setLivros] = useState([]);
    const [erro, setErro] = useState('');

    // Função para adicionar livros no catalogo
    const adicionarLivro = () => {
        if (!titulo.trim() || !autor.trim()) {
            setErro('Título e Autor são obrigatórios!');
            return;
        }

        const novoLivro = {
            id: Date.now(),
            titulo: titulo.trim(),
            autor: autor.trim(),
            ano: ano.trim() || 'N/I',
            categoria: categoria,
            disponivel: disponivel
        };

        setLivros([...livros, novoLivro]);
        setTitulo('');
        setAutor('');
        setAno('');
        setErro('');
    };

    // Deleta um livro cadastrado
    const excluirLivro = (id) => {
        setLivros(livros.filter((l) => l.id !== id));
    };

    // Filtra livros com base na busca do usuario
    const livrosExibidos = livros.filter((l) => 
        l.titulo.toLowerCase().includes(termoBusca.toLowerCase())
    );

    return (
        <div className="card-formulario">
            <h2>BIBLIOTECA COMUNITÁRIA</h2>

            <input type="text" placeholder="Título do livro *" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
            <input type="text" placeholder="Autor *" value={autor} onChange={(e) => setAutor(e.target.value)} />
            <input type="text" placeholder="Ano de publicação" value={ano} onChange={(e) => setAno(e.target.value)} />

            <select value={categoria} onChange={(e) => setCategoria(e.target.value)}>
                <option value="Ficção">Ficção</option>
                <option value="História">História</option>
                <option value="Ciências">Ciências</option>
                <option value="Outros">Outros</option>
            </select>

            <select value={disponivel} onChange={(e) => setDisponivel(e.target.value === 'true')}>
                <option value="true">Situação: Disponível</option>
                <option value="false">Situação: Emprestado</option>
            </select>

            <button onClick={adicionarLivro}>Cadastrar Livro</button>

            {erro && <p style={{ color: '#dc2626', margin: 0, fontSize: '0.9rem', textAlign: 'center' }}>{erro}</p>}

            <hr style={{ border: 'none', borderTop: '1px solid #e9d5ff', margin: '5px 0' }} />

            <input 
                type="text" 
                placeholder="🔍 Pesquisar por título..." 
                value={termoBusca} 
                onChange={(e) => setTermoBusca(e.target.value)} 
            />

            <div className="Resultado">
                <p>Total de livros: {livros.length}</p>
            </div>

            {livrosExibidos.length === 0 && (
                <p style={{ textAlign: 'center', color: '#6b7280', fontSize: '0.9rem' }}>
                    Nenhum resultado encontrado.
                </p>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {livrosExibidos.map((item) => (
                    <div key={item.id} style={{ padding: '12px', border: '1px solid #e9d5ff', borderRadius: '6px', backgroundColor: '#faf5ff' }}>
                        <strong>{item.titulo}</strong><br />
                        <small>Autor: {item.autor} ({item.ano})</small><br />
                        <small>Categoria: {item.categoria}</small><br />
                        <span style={{ color: item.disponivel ? '#16a34a' : '#dc2626', fontWeight: 'bold', fontSize: '0.85rem' }}>
                            {item.disponivel ? '✔ Disponível' : '✖ Emprestado'}
                        </span>
                        <button onClick={() => excluirLivro(item.id)} style={{ backgroundColor: '#dc2626', marginTop: '8px', padding: '6px' }}>
                            Excluir
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default App;