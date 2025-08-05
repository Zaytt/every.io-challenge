import { useState } from 'react';
import { Task } from '../../types/Task.type';
import TodoColumn from './TodoColumn';
import AddTask from './AddTask';
import './ChallengeComponent.css';

const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Mow The lawn',
    status: 'todo',
  },
  {
    id: 2,
    title: 'Pull Weeds',
    status: 'inProgress',
  },
  {
    id: 3,
    title: 'Rake the leaves',
    status: 'done',
  },
];

const forwardSteps = {
  todo: 'inProgress',
  inProgress: 'done',
  done: 'done',
};

const backwardSteps = {
  todo: 'todo',
  inProgress: 'todo',
  done: 'inProgress',
};

export function ChallengeComponent() {
  // Keep all of the tasks in a single array which we then filter for each column
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Filter the tasks for each status. A bit redundant having to filter the same array 3 times, but easier to read
  const todoTasks = tasks.filter((task) => task.status === 'todo');
  const inProgressTasks = tasks.filter((task) => task.status === 'inProgress');
  const doneTasks = tasks.filter((task) => task.status === 'done');

  const addTask = (title: string) => {
    setTasks((prev) => {
      return [
        ...prev,
        {
          id: tasks[tasks.length - 1].id + 1,
          title,
          status: 'todo',
        },
      ];
    });
  };

  const handleForward = (task: Task) => {
    const newTask = {
      ...task,
      status: forwardSteps[task.status] as Task['status'],
    };
    const newTaskList = tasks.filter((item) => item.id !== task.id);
    newTaskList.push(newTask);
    setTasks(newTaskList);
  };

  const handleBackward = (task: Task) => {
    const newTask = {
      ...task,
      status: backwardSteps[task.status] as Task['status'],
    };
    const newTaskList = tasks.filter((item) => item.id !== task.id);
    newTaskList.push(newTask);
    setTasks(newTaskList);
  };

  return (
    <div className="main-container">
      <div className="columns-container">
        <TodoColumn title="To Do" tasks={todoTasks} goForward={handleForward} />
        <TodoColumn
          title="In Progress"
          tasks={inProgressTasks}
          goForward={handleForward}
          goBackward={handleBackward}
        />
        <TodoColumn
          title="Done"
          tasks={doneTasks}
          goBackward={handleBackward}
        />
      </div>
      <AddTask addTask={addTask} />
    </div>
  );
}
