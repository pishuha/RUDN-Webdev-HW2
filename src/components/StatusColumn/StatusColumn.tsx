import { Task, TaskStatus } from '../../types'
import TaskCard from '../TaskCard/TaskCard'
import styles from './StatusColumn.module.css'

const STATUS_LABELS: Record<TaskStatus, string> = {
  0: 'К выполнению',
  1: 'В работе',
  2: 'Выполнено',
}

const STATUS_COLORS: Record<TaskStatus, string> = {
  0: '#e05c5c',
  1: '#f0a500',
  2: '#4caf81',
}

interface StatusColumnProps {
  status: TaskStatus
  tasks: Task[]
}

const StatusColumn = ({ status, tasks }: StatusColumnProps) => {
  return (
    <div className={styles.column}>
      <div className={styles.columnHeader}>
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: STATUS_COLORS[status],
            display: 'inline-block',
            flexShrink: 0,
          }}
        />
        <span className={styles.columnTitle}>{STATUS_LABELS[status]}</span>
        <span className={styles.columnCount}>{tasks.length}</span>
      </div>
      <div className={styles.columnBody}>
        {tasks.length === 0 ? (
          <div className={styles.empty}>Нет задач</div>
        ) : (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        )}
      </div>
    </div>
  )
}

export default StatusColumn
