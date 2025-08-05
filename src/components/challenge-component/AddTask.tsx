import React, { useState } from 'react';

interface AddTaskProps {
  addTask: (title: string) => void;
}
const AddTask = ({ addTask }: AddTaskProps) => {
  const [newTask, setNewTask] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setNewTask(e.target.value);
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTask.trim()) {
      addTask(newTask.trim());
      setNewTask('');
    }
  };

  return (
    <div className="add-task-section">
      <form className="add-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="add-task-input"
          value={newTask}
          onChange={handleInputChange}
          placeholder="Walk the dog"
        />
        <button className="add-task-button" disabled={!newTask.trim()}>
          +
        </button>
      </form>
    </div>
  );
};

export default AddTask;
