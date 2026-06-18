import { Card } from 'antd'
import { useNavigate } from 'react-router-dom'
import { Task } from '../../types'
import styles from './TaskCard.module.css'

interface TaskCardProps {
  task: Task
}

const TaskCard = ({ task }: TaskCardProps) => {
  const navigate = useNavigate()

  return (
    <Card className={styles.card} size="small" onClick={() => navigate(`/task/${task.id}`)}>
      <div
        className={styles.cardId}
        onClick={(e) => {
          e.stopPropagation()
          navigate(`/task/${task.id}`)
        }}
      >
        #{task.id}
      </div>
      <div className={styles.cardTitle}>{task.title}</div>
    </Card>
  )
}

export default TaskCard
