import { useState, useEffect } from "react";

export default function TarefasSimples() {
    const [listaDeTarefas, setListaDeTarefas] = useState([]);
    const [novaTarefa, setNovaTarefa] = useState("");

    // Carregar tarefas salvas do localStorage (uma vez ao iniciar)
    useEffect(() => {
        const tarefasSalvas = localStorage.getItem("tarefasSimples");
        if (tarefasSalvas) {
            try {
                setListaDeTarefas(JSON.parse(tarefasSalvas));
            } catch (erro) {
                console.error("Erro ao fazer parse do JSON:", erro);
                setListaDeTarefas([]);
            }
        }
    }, []);

    // Salvar tarefas sempre que a lista mudar
    useEffect(() => {
        if(listaDeTarefas.length >0){
            localStorage.setItem("tarefasSimples", JSON.stringify(listaDeTarefas))}
    }, [listaDeTarefas])


    function adicionarTarefa() {
        if (novaTarefa.trim() === "") return;

        setListaDeTarefas([...listaDeTarefas, novaTarefa.trim()]);
        setNovaTarefa("");
    }

    function removerTarefa(index) {
        const novaLista = listaDeTarefas.filter((_, i) => i !== index);
        setListaDeTarefas(novaLista);
    }

    function ordenarTarefas() {
        const ordenada = [...listaDeTarefas].sort((a, b) =>
            a.localeCompare(b)
        );
        setListaDeTarefas(ordenada);
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "500px" }}>
            <h1 className="text-center mb-4">Tarefas Simples</h1>

            <div className="input-group mb-3">
                <input
                    type="text"
                    className="form-control"
                    placeholder="Digite a nova tarefa"
                    value={novaTarefa}
                    onChange={(e) => setNovaTarefa(e.target.value)}
                />
                <button className="btn btn-primary" onClick={adicionarTarefa}>
                    Adicionar
                </button>
                <button className="btn btn-warning btn-sm" onClick={ordenarTarefas}>
                    Ordenar
                </button>
            </div>

            <ul className="list-group">
                {listaDeTarefas.length === 0 && (
                    <li className="list-group-item text-center text-muted">
                        Nenhuma tarefa adicionada
                    </li>
                )}
                {listaDeTarefas.map((tarefa, index) => (
                    <li
                        key={index}
                        className="list-group-item d-flex justify-content-between"
                    >
                        {tarefa}
                        <button
                            className="btn btn-danger btn-sm"
                            onClick={() => removerTarefa(index)}
                        >
                            Remover
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
