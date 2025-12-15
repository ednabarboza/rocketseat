import styles from './Header.module.css'
import Logo from '../../assets/Logo.svg'


export const Header = () => {
    return (
        <header className={styles.header}>
            <img src={Logo} alt="Logotipo do projeto toDo List" />
        </header>
        
    )
}
