import { useState } from 'react'
import { Button, Card, Form, Input, Typography, message } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useTaskMutations } from '../../hooks/useTasks'
import styles from './CreateTaskPage.module.css'

const CreateTaskPage = () => {
  const navigate = useNavigate()
  const { createTask } = useTaskMutations()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [messageApi, contextHolder] = message.useMessage()

  const handleCreate = () => {
    if (!title.trim()) {
      messageApi.error('Введите название задачи')
      return
    }
    const task = createTask(title.trim(), description.trim())
    messageApi.success('Задача создана')
    setTimeout(() => navigate(`/task/${task.id}`), 500)
  }

  return (
    <div className={styles.page}>
      {contextHolder}
      <Card className={styles.card}>
        <Typography.Title level={4} className={styles.title}>
          Новая задача
        </Typography.Title>
        <Form layout="vertical">
          <Form.Item
            label={<span className={styles.label}>Название</span>}
            required
          >
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Введите название задачи"
              style={{ background: '#16213e', borderColor: '#2a2a3e', color: '#e0e0e0' }}
              maxLength={100}
              showCount
            />
          </Form.Item>
          <Form.Item label={<span className={styles.label}>Описание</span>}>
            <Input.TextArea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Необязательное описание задачи"
              rows={4}
              style={{ background: '#16213e', borderColor: '#2a2a3e', color: '#e0e0e0' }}
              maxLength={500}
              showCount
            />
          </Form.Item>
          <Form.Item style={{ marginBottom: 0 }}>
            <Button
              type="primary"
              onClick={handleCreate}
              style={{ background: '#7c6af7', borderColor: '#7c6af7', width: '100%' }}
            >
              Создать
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  )
}

export default CreateTaskPage
