import styles from './TaskSumary.module.css'
import type { Task } from '../../types/Task'

interface TaskSumaryProps {
  tasks: Task[]
}

export const TaskSumary = ({ tasks }: TaskSumaryProps) => {
  const created = tasks.length
  const done = tasks.filter(task => task.done).length

  return (
    <div className={styles.container}>
      <header className={styles.containerHeader}>
        <div>
          <p>Tarefas criadas</p>
          <span>{created}</span>
        </div>

        <div>
          <p>Concluídas</p>
          <span>
            {done} de {created}
          </span>
        </div>
      </header>
    </div>
  )
}



// import styles from './TaskSumary.module.css'

// export const TaskSumary = ({ tasks }) => {

//     const created = tasks.length
//     const done = tasks.filter(t => t.done).length

//     return (
//         <div className={styles.container}>
//             <header className={styles.containerHeader}>
                
//                 <div>
//                     <p>Tarefas criadas</p>
//                     <span>{created}</span>
//                 </div>

//                 <div>
//                     <p>Concluídas</p>
//                     <span>{done} de {created}</span>
//                 </div>

//             </header>
//         </div>
//     )
// }
