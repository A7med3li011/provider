import { useUsers, useCreateUser, useDeleteUser } from '../hooks/useUsers';

/**
 * Example component showing how to use React Query hooks
 */
const UsageExample = () => {
  // Fetch users
  const { data: users, isLoading, isError, error } = useUsers();

  // Mutations
  const createUserMutation = useCreateUser();
  const deleteUserMutation = useDeleteUser();

  // Handle create user
  const handleCreateUser = () => {
    createUserMutation.mutate({
      name: 'John Doe',
      email: 'john@example.com',
    });
  };

  // Handle delete user
  const handleDeleteUser = (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      deleteUserMutation.mutate(id);
    }
  };

  if (isLoading) {
    return <div>Loading users...</div>;
  }

  if (isError) {
    return <div>Error: {error.message}</div>;
  }

  return (
    <div>
      <h1>Users</h1>

      <button
        onClick={handleCreateUser}
        disabled={createUserMutation.isPending}
      >
        {createUserMutation.isPending ? 'Creating...' : 'Create User'}
      </button>

      <ul>
        {users?.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
            <button
              onClick={() => handleDeleteUser(user.id)}
              disabled={deleteUserMutation.isPending}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsageExample;
