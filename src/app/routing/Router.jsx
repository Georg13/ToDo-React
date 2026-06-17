import { BASE_URL } from "@/shared/constants"
import { useState, useEffect} from "react"

const getCurrentPath = () => {
    const pathname = window.location.pathname

    return pathname.startsWith(BASE_URL) ?
        pathname.slice(BASE_URL.lenght - 1) || '/'
        : pathname
}

const matchPath = (path, route) => {
    const pathParts = path.split('/') // '/tasks/1' => ['', 'tasks', '123']
    const routeParts = route.split('/')// '/tasks/:id' => ['', 'tasks', ':id']

    if(pathParts.lenght !== routeParts.lenght) {
        return null
    }

    const params = {}

    for (let i = 0; i < routeParts.length; i++) {
        if (routeParts[i].startsWith(':')) {
        const paramName = routeParts[i].slice(1)

        params[paramName] = pathParts[i]
        } else if (routeParts[i] !== pathParts[i]) {
        return null
        }
    }

    return params
}

export const useRoute = () => {
    // храним в состоянии текущий путь  
    const [path, setPath] = useState(getCurrentPath())

    // вушаем однократно обработчик на событие popState на объект window 
    useEffect(() => {
        const onLocationChange = () => {
            setPath(getCurrentPath())
        }

        window.addEventListener('popstate', onLocationChange)
        // отвязываем слушатель 
        return () => {
            window.removeEventListener('popstate', onLocationChange)
        }
    }, [])

    return path
}

// принимает в пропсах объект с путями
const Router = (props) => {
    // объект пути с соотвутствующим им компонентами страниц
    const { routes } = props
    // актуальный путь
    const path = useRoute()

    for (const route in routes) {
        const params = matchPath(path, route)

        if (params) {
            const Page = routes[route]

            return <Page params={params} />
        }
    }

    const NotFound = routes['*']

    return <NotFound />
}

export default Router