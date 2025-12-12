import { Check, Trash } from 'phosphor-react'
import styles from './TaskList.module.css'

export const TaskList = ({tasks, setTasks}) => {

    const toggleDone = (index) => {
        setTasks(prev =>
            prev.map((task, i) =>
                i === index ? { ...task, done: !task.done } : task
            )
        )
    }

    const deleteTask = (index) => {
    setTasks(prev => prev.filter((task, i) => i !== index))
}


    return (
        <>
            <div className={styles.container}></div>
            <div className={styles.listTasks}>
                {tasks.map((eachTask, index) => {
                    return (
                        <div key={index} className={styles.taskItem}>
                            <label className={styles.checkboxWrapper}>
                                 <input 
                                 type="checkbox" 
                                 checked={eachTask.done}
                                 onChange={() => toggleDone(index)}
                                 /> 
                                <span className={styles.customCheckbox}>
                                        <Check size={12}/>
                                </span>
                            </label>
                   
                    <p className={eachTask.done ? styles.completedText : styles.notCompletedText}>
                                {eachTask.text}
                            </p>
                   <Trash size={16} className={styles.trashItem} onClick={() => deleteTask(index)}/>
                </div>
                    )
                }) }
            </div>

            
        </>
        
    )
}

