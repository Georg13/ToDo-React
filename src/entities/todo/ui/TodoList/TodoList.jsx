import { memo, useContext } from 'react'
import TodoItem from '../TodoItem'
import { TasksContext } from '@/entities/todo'

const TodoList = (props) => {
  const { styles } = props

  const {
    tasks,
    filteredTasks,
  } = useContext(TasksContext)

  const hasTasks = tasks.length > 0
  const isEmptyFilteredTasks = filteredTasks?.length === 0

  if (!hasTasks) {
    return <div className={styles.emptyMessage}>There are no tasks yet</div>
  }

  if (hasTasks && isEmptyFilteredTasks) {
    return <div className={styles.emptyMessage}>Tasks not found</div>
  }

    return (
        <ul className={styles.list}>
            {/* {tasks.map(({id, title, isDone}) => (
               <TodoItem 
                    className="todo__item"
                    key={id}
                    id={id}
                    title={title}
                    isDone={isDone}
                /> 
            ))} */}

            {/* аналог со спрет оператором */}
            {(filteredTasks ?? tasks).map((task) => (
               <TodoItem 
                    className={styles.item}
                    key={task.id}
                    {...task}
                /> 
            ))}
        </ul>
    )
}

export default memo(TodoList)