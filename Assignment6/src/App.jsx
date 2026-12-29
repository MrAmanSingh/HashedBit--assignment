
import React, { useState } from 'react';

function App() {

    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState([]);

    // Add new task
    const addTask = () => {

        const trimmedTask = task.trim();

        if (trimmedTask === '') {
            alert('Please enter a task!');
            return;
        }

        const newTask = {
            id: Date.now(),
            name: trimmedTask
        };

        // Add task and sort in ascending order
        const updatedTasks = [...tasks, newTask].sort(
            (a, b) => a.name.localeCompare(b.name, undefined, {
                sensitivity: 'base'
            })
        );

        setTasks(updatedTasks);

        // Clear input after successful addition
        setTask('');
    };

    // Delete task
    const deleteTask = (id) => {
        const updatedTasks = tasks.filter(
            (item) => item.id !== id
        );

        setTasks(updatedTasks);
    };

    // Add task when Enter is pressed
    const handleKeyDown = (event) => {
        if (event.key === 'Enter') {
            addTask();
        }
    };

    return (
        <div>
            <h1>My To-Do List</h1>

            <input
                type="text"
                placeholder="Enter your task"
                value={task}
                onChange={(event) => setTask(event.target.value)}
                onKeyDown={handleKeyDown}
            />

            <button onClick={addTask}>
                Add
            </button>

            <h2>Tasks</h2>

            {tasks.length === 0 ? (
                <p>No tasks available. Add your first task!</p>
            ) : (
                <ul>
                    {tasks.map((item) => (
                        <li key={item.id}>
                            {item.name}

                            <button
                                onClick={() => deleteTask(item.id)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            <p>Total Tasks: {tasks.length}</p>
        </div>
    );
}

export default App;
