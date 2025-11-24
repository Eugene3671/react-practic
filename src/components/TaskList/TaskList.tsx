import type { UsersResponse } from "../../type";
import css from "./TaskList.module.css";

interface TaskListProps {
  users: UsersResponse[];
}
function TaskList({ users }: TaskListProps) {
  return (
    <div>
      <h2>User:</h2>
      <ul className={css.userList}>
        {users.map((user) => (
          <li key={user.id} className={css.userItem}>
            <p>Name:{user.name}</p>
            <p>Email:{user.email}</p>
            <p>Company:{user.company.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TaskList;
