import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { fetchPosts, fetchUsers } from "../../services/Api";
import TaskList from "../TaskList/TaskList";
import { useEffect, useState } from "react";
import type { UsersResponse } from "../../type";
import TaskForm from "../TaskForm/TaskForm";
import { TaskItem } from "../TaskItem/TaskItem";
import { useDebounce } from "use-debounce";
import { Pagination } from "../Pagination/Pagination";
import { PostList } from "../PostList/PostList";

function App() {
  const [users, setUsers] = useState<UsersResponse[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [debounceQuery] = useDebounce(query, 1000);
  const [page, setPage] = useState(1);

  const {
    data: usersData,
    isLoading: usersLoading,
    isError: usersError,
  } = useQuery({
    queryKey: ["users", debounceQuery],
    queryFn: () => fetchUsers(debounceQuery),
    placeholderData: keepPreviousData,
  });
  useEffect(() => {
    if (usersData) {
      setUsers(usersData);
    }
  }, [usersData]);
  const {
    data: postsData,
    isLoading: postsLoading,
    isError: postsError,
  } = useQuery({
    queryKey: ["notes", page],
    queryFn: () => fetchPosts(page),
    placeholderData: keepPreviousData,
  });
  return (
    <div>
      <Pagination totalPages={10} currentPage={page} onPageChange={setPage} />
      {postsLoading && <p>Loading...</p>}
      {!postsLoading && postsData && !postsError && (
        <PostList posts={postsData} />
      )}

      <TaskItem value={query} onChange={setQuery} />
      <button type="button" onClick={() => setIsModalOpen(true)}>
        Add user
      </button>
      {!usersLoading && usersData && !usersError && <TaskList users={users} />}
      {isModalOpen && (
        <TaskForm
          onCancel={() => {
            setIsModalOpen(false);
          }}
        />
      )}
    </div>
  );
}
export default App;
