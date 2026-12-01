import { useState, type FormEvent } from 'react'
import { PRIORITIES, TASK_STATUSES, type TaskInput } from '../types.ts'
import './forms.css'

interface Props {
  initial?: TaskInput
  submitLabel: string
  onSubmit: (v: TaskInput) => Promise<void> | void
  onCancel: () => void
}

const EMPTY: TaskInput = {
  title: '', project: '', dueDate: new Date().toISOString().slice(0, 10),
  status: 'To Do', priority: 'Medium', description: '',
}

export default function TaskForm({ initial, submitLabel, onSubmit, onCancel }: Props) {
  const [v, setV] = useState<TaskInput>(initial ?? EMPTY)
  const [busy, setBusy] = useState(false)
  const set = <K extends keyof TaskInput>(k: K, val: TaskInput[K]) => setV((p) => ({ ...p, [k]: val }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setBusy(true)
    try {
      await onSubmit({ ...v, title: v.title.trim(), project: v.project.trim() })
    } finally {
      setBusy(false)
    }
  }
  // ... 31-р мөрөөс хойших хэсгийг (return JSX) зургаар илгээгээгүй байна
}