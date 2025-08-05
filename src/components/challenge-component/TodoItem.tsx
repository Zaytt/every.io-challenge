import { Task } from '../../types/Task.type';

interface TodoItemProps {
  task: Task;
  goForward?: (task: Task) => void;
  goBackward?: (task: Task) => void;
}
export const TodoItem = ({ task, goForward, goBackward }: TodoItemProps) => {
  const { title } = task;

  const handleGoBackward = () => {
    if (goBackward) {
      goBackward(task);
    }
  };

  const handleGoForward = () => {
    if (goForward) {
      goForward(task);
    }
  };

  return (
    <div className="todo-item">
      <button
        onClick={handleGoBackward}
        disabled={!goBackward}
        className="nav-button backward"
        aria-label="Move task backward"
      >
        ←
      </button>
      <h3>{title}</h3>
      <button
        onClick={handleGoForward}
        disabled={!goForward}
        className="nav-button forward"
        aria-label="Move task forward"
      >
        →
      </button>
    </div>
  );
};
