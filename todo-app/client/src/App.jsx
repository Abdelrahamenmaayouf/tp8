import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');

  // Récupérer les tâches depuis le backend
  useEffect(() => {
    axios.get('http://localhost:5000/tasks')
      .then((response) => {
        setTasks(response.data);
      })
      .catch((error) => {
        console.error('Erreur lors de la récupération des tâches:', error);
      });
  }, []);

  // Ajouter une nouvelle tâche
  const handleAddTask = () => {
    if (newTask.trim()) {
      axios.post('http://localhost:5000/tasks', { title: newTask })
        .then((response) => {
          setTasks([...tasks, response.data]);
          setNewTask('');
        })
        .catch((error) => {
          console.error('Erreur lors de l\'ajout de la tâche:', error);
        });
    }
  };

  return (
    <div className="App">
      <h1>📝 Liste des Tâches</h1>
      
      <div className="input-container">
        <input
          type="text"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Ajouter une tâche..."
          onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
        />
        <button onClick={handleAddTask}>Ajouter</button>
      </div>

      <div className="tasks-container">
        {tasks.length === 0 ? (
          <p className="no-tasks">Aucune tâche à afficher</p>
        ) : (
          <ul>
            {tasks.map((task) => (
              <li key={task._id}>
                <span>{task.title}</span>
                <span className={task.completed ? 'completed' : 'pending'}>
                  {task.completed ? '✅ Complétée' : '⏳ En cours'}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default App;