import { PlusCircle } from 'phosphor-react'
import styles from './Search.module.css'
import { useState } from 'react'


export const Search = ({onAddTask}) => {
    const [task, setTask] = useState([]);
    
    const handleSubmit = (e) => {
       e.preventDefault();
       console.log('Tarefa adicionada:', task);
       onAddTask(task)
        setTask('');
    }
    

    return (
        <div className={styles.containerPrincipal}>
            <form className={styles.containerSearch} onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={task}
                    onChange={(e) => setTask(e.target.value)}
                    placeholder="Adicione uma nova tarefa"
                />
                <button type="submit">
                    Criar
                    <PlusCircle size={16} />
                </button>
            </form>
        </div>
        
    )
}

