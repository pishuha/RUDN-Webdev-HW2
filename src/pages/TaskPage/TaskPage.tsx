import { Button, Card, Divider, Popconfirm, Tag, Typography, message } from 'antd'
import { DeleteOutlined } from '@ant-design/icons'
import { useNavigate, useParams } from 'react-router-dom'
import { useTask, useTaskMutations } from '../../hooks/useTasks'
import { TaskStatus } from '../../types'
import styles from './TaskPage.module.css'

const STATUS_LABELS: Record<TaskStatus, string> = {
  0: 'К выполнению',
  1: 'В работе',
  2: 'Выполнено',
}

const STATUS_COLORS: Record<TaskStatus, string> = {
  0: 'error',
  1: 'warning',
  2: 'success',
}

const ALL_STATUSES: TaskStatus[] = [0, 1, 2]

const TaskPage = () => {
  const { id } = useParams<{ id: string }>()
  const taskId = Number(id)
  const task = useTask(taskId)
  const navigate = useNavigate()
  const { updateStatus, deleteTask } = useTaskMutations()
  const [messageApi, contextHolder] = message.useMessage()

  if (!task) {
    return (
      <div className={styles.page}>
        <div className={styles.notFound}>
          <Typography.Text style={{ color: '#5a5a7a' }}>Задача не найдена</Typography.Text>
        </div>
      </div>
    )
  }

  const handleStatusChange = (status: TaskStatus) => {
    updateStatus(task.id, status)
    messageApi.success(`Статус изменён на "${STATUS_LABELS[status]}"`)
  }

  const handleDelete = () => {
    deleteTask(task.id)
    navigate('/board')
  }

  return (
    <div className={styles.page}>
      {contextHolder}
      <Card className={styles.card}>
        <div className={styles.taskId}>#{task.id}</div>
        <Typography.Title level={4} className={styles.taskTitle}>
          {task.title}
        </Typography.Title>

        <div className={styles.fieldLabel}>Статус</div>
        <div className={styles.fieldValue}>
          <Tag color={STATUS_COLORS[task.status]}>{STATUS_LABELS[task.status]}</Tag>
        </div>

        <div className={styles.fieldLabel}>Дата создания</div>
        <div className={styles.fieldValue}>
          {task.createdAt.toLocaleString('ru-RU')}
        </div>

        <div className={styles.fieldLabel}>Описание</div>
        {task.description ? (
          <div className={styles.fieldValue}>{task.description}</div>
        ) : (
          <div className={styles.emptyDescription}>Описание не указано</div>
        )}

        <Divider className={styles.divider} />

        <div className={styles.actions}>
          <div className={styles.statusButtons}>
            {ALL_STATUSES.filter((s) => s !== task.status).map((s) => (
              <Button
                key={s}
                size="small"
                onClick={() => handleStatusChange(s)}
                style={{
                  background: '#16213e',
                  borderColor: '#2a2a3e',
                  color: '#c8c8d4',
                }}
              >
                → {STATUS_LABELS[s]}
              </Button>
            ))}
          </div>

          <Popconfirm
            title="Удалить задачу?"
            description="Это действие нельзя отменить"
            onConfirm={handleDelete}
            okText="Удалить"
            cancelText="Отмена"
            okButtonProps={{ danger: true }}
          >
            <Button
              danger
              icon={<DeleteOutlined />}
              size="small"
            >
              Удалить
            </Button>
          </Popconfirm>
        </div>
      </Card>
    </div>
  )
}

export default TaskPage
