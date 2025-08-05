import React from 'react';
import { Task } from '../../types/Task.type';
import { TodoItem } from './TodoItem';

interface TodoColumnProps {
  title: string;
  tasks: Task[];
  goForward?: (task: Task) => void;
  goBackward?: (task: Task) => void;
}

const TodoColumn = ({
  title,
  tasks,
  goBackward,
  goForward,
}: TodoColumnProps) => {
  return (
    <div className="todo-column">
      <h2>{title}</h2>
      {tasks.map((task) => (
        <TodoItem
          key={task.id}
          task={task}
          goForward={goForward}
          goBackward={goBackward}
        />
      ))}
    </div>
  );
};

export default TodoColumn;
