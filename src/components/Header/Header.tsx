import { Button } from 'antd'
import { AppstoreOutlined, PlusOutlined, UnorderedListOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import styles from './Header.module.css'

const Header = () => {
  const navigate = useNavigate()

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <AppstoreOutlined style={{ fontSize: 24, color: '#7c6af7' }} />
        <span className={styles.logoText}>Доска задач</span>
      </div>
      <nav className={styles.nav}>
        <Button
          type="text"
          icon={<UnorderedListOutlined />}
          onClick={() => navigate('/board')}
          style={{ color: '#e0e0e0' }}
        >
          Задачи
        </Button>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => navigate('/create')}
          style={{ background: '#7c6af7', borderColor: '#7c6af7' }}
        >
          Создать
        </Button>
      </nav>
    </header>
  )
}

export default Header
