import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import toast from 'react-hot-toast';
import { FiPlus, FiEdit, FiTrash2, FiSave, FiX, FiLogOut } from 'react-icons/fi';
import taskService from '../../services/taskService';
import useAuthStore from '../../store/useAuthStore';
import type { Task } from '../../types/task';
import './Todo.css';

const Todo: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskName, setNewTaskName] = useState('');
  const [editingTask, setEditingTask] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const logoutAsync = useAuthStore((state) => state.logoutAsync);

  useEffect(() => {
    fetchTasks();
  }, []);

  const sortTasks = (taskList: Task[]) => {
    return taskList.sort((a, b) => Number(a.estado) - Number(b.estado));
  };

  const fetchTasks = async () => {
    try {
      const response = await taskService.getTasks();
      const fetchedTasks = response.data.data || [];
      setTasks(sortTasks(fetchedTasks));
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al cargar tareas');
    }
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskName.trim()) return;

    setLoading(true);
    try {
      const response = await taskService.createTask(newTaskName.trim());
      const newTask = response.data.data; 
      setTasks(prev => sortTasks([...prev, newTask]));
      setNewTaskName('');
      toast.success('Tarea creada');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al crear tarea');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleTask = async (task: Task) => {
    try {
      await taskService.updateTask(task.id, { nombre: task.nombre, estado: !task.estado });
      setTasks(prev => sortTasks(prev.map(t => t.id === task.id ? { ...t, estado: !t.estado } : t)));
      toast.success('Tarea actualizada');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al actualizar tarea');
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task.id);
    setEditName(task.nombre);
  };

  const handleSaveEdit = async () => {
    if (!editName.trim()) return;

    const currentTask = tasks.find(t => t.id === editingTask);
    if (!currentTask) return;

    try {
      await taskService.updateTask(editingTask!, { nombre: editName.trim(), estado: currentTask.estado });
      setTasks(prev => sortTasks(prev.map(t => t.id === editingTask ? { ...t, nombre: editName.trim() } : t)));
      setEditingTask(null);
      setEditName('');
      toast.success('Tarea editada');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al editar tarea');
    }
  };

  const handleCancelEdit = () => {
    setEditingTask(null);
    setEditName('');
  };

  const handleDeleteTask = async (id: string) => {
    if (!confirm('¿Estás seguro de eliminar esta tarea?')) return;

    try {
      await taskService.deleteTask(id);
      setTasks(prev => sortTasks(prev.filter(t => t.id !== id)));
      toast.success('Tarea eliminada');
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al eliminar tarea');
    }
  };

  const handleLogout = async () => {
    try {
      await logoutAsync();
      toast.success('Sesión cerrada');
      navigate('/');
    } catch (error) {
      toast.error('Error al cerrar sesión');
    }
  };

  return (
    <div className="todo-container">
      <div className="todo-header">
        <h1>Mis Tareas</h1>
        <button onClick={handleLogout} className="logout-button">
          <FiLogOut size={18} />
        </button>
      </div>

      <form onSubmit={handleCreateTask} className="add-task-form">
        <input
          type="text"
          value={newTaskName}
          onChange={(e) => setNewTaskName(e.target.value)}
          placeholder="Nueva tarea..."
          className="task-input"
          required
        />
        <button type="submit" disabled={loading} className="add-button">
          <FiPlus /> {loading ? 'Agregando...' : 'Agregar'}
        </button>
      </form>

      <div className="tasks-list">
        {tasks.length === 0 ? (
          <p className="no-tasks">No hay tareas aún. ¡Agrega una!</p>
        ) : (
          tasks.map((task) => (
            <div key={task.id} className="task-item">
              <div className="task-label">
                <input
                  type="checkbox"
                  checked={task.estado}
                  onChange={() => handleToggleTask(task)}
                  className="task-checkbox"
                />
                {editingTask === task.id ? (
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSaveEdit();
                      } else if (e.key === 'Escape') {
                        handleCancelEdit();
                      }
                    }}
                    className="edit-input"
                    autoFocus
                  />
                ) : (
                  <span className={`task-name ${task.estado ? 'completed' : ''}`}>
                    {task.nombre}
                  </span>
                )}
              </div>
              <div className="task-actions">
                {editingTask === task.id ? (
                  <>
                    <button onClick={handleSaveEdit} className="save-button">
                      <FiSave size={18} />
                    </button>
                    <button onClick={handleCancelEdit} className="cancel-button">
                      <FiX size={18}/>
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEditTask(task)} className="edit-button">
                      <FiEdit size={18} />
                    </button>
                    <button onClick={() => handleDeleteTask(task.id)} className="delete-button">
                      <FiTrash2 size={18} /> 
                    </button>
                  </>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Todo;