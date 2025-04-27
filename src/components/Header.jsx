import style from './Header.module.css'
import igniteLogo from '../assets/ignite-logo.svg'

export const Header = () => {
  return (
    <header className={style.header}>
        <img src={igniteLogo} alt="Logo do ignite" />
    </header>    
  )
}


