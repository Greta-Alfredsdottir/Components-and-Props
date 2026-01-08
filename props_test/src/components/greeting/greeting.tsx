
import style from './greeting.module.scss'
// i curlybrackets er placeholdernavn
interface greetingInterface{
    text: string 
}
export function Greeting({text}:greetingInterface){
    return(<p className={style.minGreeting}>{text}</p>)
}