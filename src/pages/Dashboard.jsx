import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Plus,
    LogOut,
    Trash2,
    CheckCircle,
    Circle,
    ClipboardList
} from 'lucide-react';

const Dashboard = ({ user, logout }) => {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchTasks();
    }, []);

    const fetchTasks = async () => {
        try {
            const { data } = await axios.get('/tasks');
            setTasks(data);
        } catch (error) {
            console.error('Failed to fetch tasks', error);
        }
    };

    const addTask = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        setLoading(true);
        try {
            const { data } = await axios.post('/tasks', { title, description });
            setTasks([data, ...tasks]);
            setTitle('');
            setDescription('');
        } catch (error) {
            console.error('Failed to add task', error);
        } finally {
            setLoading(false);
        }
    };

    const toggleTask = async (id, completed) => {
        try {
            const { data } = await axios.put(`/tasks/${id}`, { completed: !completed });
            setTasks(tasks.map(t => t._id === id ? data : t));
        } catch (error) {
            console.error('Failed to toggle task', error);
        }
    };

    const deleteTask = async (id) => {
        try {
            await axios.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
        } catch (error) {
            console.error('Failed to delete task', error);
        }
    };

    return (
        <div className="dashboard">
            <header className="nav-bar">
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <div style={{ background: 'var(--primary)', padding: '0.75rem', borderRadius: '1rem' }}>
                        <ClipboardList size={24} color="white" />
                    </div>
                    <div>
                        <h2 style={{ fontSize: '1.25rem', fontWeight: 700 }}>TaskMaster</h2>
                        <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Welcome, {user.name}</p>
                    </div>
                </div>
                <button onClick={logout} className="action-btn" title="Logout">
                    <LogOut size={20} />
                </button>
            </header>

            <div className="glass-card" style={{ maxWidth: 'none', marginBottom: '3rem', padding: '1.5rem' }}>
                <form onSubmit={addTask} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                    <div style={{ flex: 1 }}>
                        <input
                            className="input-field"
                            placeholder="Add a new task..."
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                    </div>
                    <div style={{ flex: 1.5 }}>
                        <input
                            className="input-field"
                            placeholder="Description (optional)"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: 'auto', padding: '0.75rem 1.5rem' }} disabled={loading}>
                        <Plus size={20} />
                        Add Task
                    </button>
                </form>
            </div>

            <div className="task-list">
                {tasks.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '5rem 0', color: 'var(--text-muted)' }}>
                        <ClipboardList size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                        <p>No tasks yet. Start by adding one above!</p>
                    </div>
                ) : (
                    tasks.map(task => (
                        <div key={task._id} className="task-card">
                            <div className="task-info">
                                <h3 className={`task-title ${task.completed ? 'completed' : ''}`}>
                                    {task.title}
                                </h3>
                                {task.description && (
                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
                                        {task.description}
                                    </p>
                                )}
                            </div>
                            <div className="task-actions">
                                <button
                                    className="action-btn complete"
                                    onClick={() => toggleTask(task._id, task.completed)}
                                    title={task.completed ? "Mark as undo" : "Mark as complete"}
                                >
                                    {task.completed ? <CheckCircle size={20} color="var(--success)" /> : <Circle size={20} />}
                                </button>
                                <button
                                    className="action-btn delete"
                                    onClick={() => deleteTask(task._id)}
                                    title="Delete task"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Dashboard;
