import { Todo } from '@/lib/types'
import TodoItem from './TodoItem';

const TodoList = ({todos}: { todos: Todo []}) => {
  return (
    <ul className="space-y-1">
      {todos.length === 0 && (
        <p className="text-center text-slate-400 py-8 italic">
          Noch keine Todos vorhanden.
        </p>
      )}
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </ul>
  );
}

export default TodoList
