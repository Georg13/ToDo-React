import { BASE_URL } from "@/shared/constants"

const RouterLink = (props) => {
    const {
        to,
        children,
        ...rest
    } = props
    

/*** 
    const handleClick = (event) => {
        event.preventDefault()
        window.history.pushState({}, '', to) // меняея урл без перезагрузки
        // в ручную генерируем событие popstate, что бы роутер узнал что изменился путь и обновил свое состояние
        window.dispatchEvent(new PopStateEvent('popstate')) 
    }

    return (
        <a href={to} onClick={handleClick} {...rest}>
            {children}
        </a>
    )
***/
    const handleClick = (event) => {
        event.preventDefault()
        window.history.pushState({}, '', to)
        window.dispatchEvent(new PopStateEvent('popstate'))
    }

    return (
        <a href={`${BASE_URL}${to}`} onClick={handleClick} {...rest}>
        {children}
        </a>
    )
}

export default RouterLink