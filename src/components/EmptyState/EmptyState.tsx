import clipboard from "../../assets/Clipboard.svg"
import styles from "./EmptyState.module.css"

export const EmptyState = () => {
    return (
        <div className={styles.container}>
            <main className={styles.containerMain}>
                <img src={clipboard} alt="Imagem de uma prancheta" />
                <div>
                    <p>Você ainda não tem tarefas cadastradas</p>
                    <p>Crie tarefas e organize seus itens a fazer</p>
                </div>                
            </main>
        </div>
    )
}