
import style from './header.module.scss'

interface headerInterface{
    text: string}
export function Header({text}:headerInterface){
    return(<header className={style.minHeader}>{text}</header>)
}