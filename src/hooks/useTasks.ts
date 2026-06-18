import { useQuery, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { Task, TaskStatus, TodoPlaceholder } from '../types'

const TASKS_KEY = ['tasks']

const fetchInitialTasks = async (): Promise<Task[]> => {
  const { data } = await axios.get<TodoPlaceholder[]>(
    'https://jsonplaceholder.typicode.com/todos?_limit=15'
  )
  return data.map((item) => ({
    id: item.id,
    title: item.title,
    description: '',
    createdAt: new Date(),
    status: item.completed ? 2 : item.id % 3 === 0 ? 1 : 0,
  }))
}

export const useTasks = () => {
  return useQuery<Task[]>({
    queryKey: TASKS_KEY,
    queryFn: fetchInitialTasks,
    staleTime: Infinity,
  })
}

export const useTask = (id: number) => {
  const { data: tasks } = useTasks()
  return tasks?.find((t) => t.id === id)
}

export const useTaskMutations = () => {
  const queryClient = useQueryClient()

  const createTask = (title: string, description: string) => {
    const tasks = queryClient.getQueryData<Task[]>(TASKS_KEY) ?? []
    const maxId = tasks.reduce((max, t) => Math.max(max, t.id), 0)
    const newTask: Task = {
      id: maxId + 1,
      title,
      description,
      createdAt: new Date(),
      status: 0,
    }
    queryClient.setQueryData<Task[]>(TASKS_KEY, [...tasks, newTask])
    return newTask
  }

  const updateStatus = (id: number, status: TaskStatus) => {
    queryClient.setQueryData<Task[]>(TASKS_KEY, (prev) =>
      prev?.map((t) => (t.id === id ? { ...t, status } : t)) ?? []
    )
  }

  const deleteTask = (id: number) => {
    queryClient.setQueryData<Task[]>(TASKS_KEY, (prev) =>
      prev?.filter((t) => t.id !== id) ?? []
    )
  }

  return { createTask, updateStatus, deleteTask }
}
