import { Spin, Typography, Alert } from 'antd'
import { useTasks } from '../../hooks/useTasks'
import { TaskStatus } from '../../types'
import StatusColumn from '../../components/StatusColumn/StatusColumn'
import styles from './BoardPage.module.css'

const STATUSES: TaskStatus[] = [0, 1, 2]

const BoardPage = () => {
  const { data: tasks, isLoading, isError } = useTasks()

  if (isLoading) {
    return (
      <div className={styles.page}>
        <div className={styles.loadingWrapper}>
          <Spin size="large" />
        </div>
      </div>
    )
  }

  if (isError) {
    return (
      <div className={styles.page}>
        <Alert type="error" message="Ошибка загрузки задач" />
      </div>
    )
  }

  return (
    <div className={styles.page}>
      <Typography.Title level={3} className={styles.title}>
        Все задачи
      </Typography.Title>
      <div className={styles.columns}>
        {STATUSES.map((status) => (
          <StatusColumn
            key={status}
            status={status}
            tasks={(tasks ?? []).filter((t) => t.status === status)}
          />
        ))}
      </div>
    </div>
  )
}

export default BoardPage
