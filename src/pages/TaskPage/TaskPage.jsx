import {useEffect, useState} from 'react'
import tasksAPI from '@/shared/api/tasks'

const TaskPage = (props) => {
    const { params } = props
    const taskId = params.id

    const [task, setTask] = useState(null)
    const [isLoading, setIsLoading] = useState(true)
    const [hasError, setHasError] = useState(false)

    //запрос к серверу по конкретной задаче
    useEffect(() => {
        tasksAPI.getById(taskId)
        .then((taskData) => {
            if (taskData.error) {
                throw new Error('Task not found');
            }

            console.log(taskData)
            setTask(taskData)
            setHasError(false)
        })
        .catch(() => {
            setHasError(true)
        })
        .finally(() => {
            setIsLoading(false)
            
  
        })
    }, [])

    if(isLoading) {
        return <div>Загрузка...</div>
    }

    if(hasError) {
        return <div>Задачи нет или что-то пошло не так</div>
    }

    return (
        <div>
        <h1>{task.title}</h1>
        <p>{task.isDone ? 'Задача выполнена' : 'Задача не выполнена'}</p>
        </div>
    )
}

export default TaskPage