export interface User {
  id: number;
  username: string;
  email: string;
  role: 'user' | 'admin';
  status: 'Active' | 'Inactive';
  lastLogin: string;
}

const STORAGE_KEY = 'app_board_users';

const defaultUsers: User[] = [
  {
    id: 1,
    username: 'user1',
    email: 'user1@example.com',
    role: 'user',
    status: 'Active',
    lastLogin: '2024-01-15 10:30 AM'
  },
  {
    id: 2,
    username: 'user2',
    email: 'user2@example.com',
    role: 'user',
    status: 'Active',
    lastLogin: '2024-01-14 02:45 PM'
  },
  {
    id: 3,
    username: 'user3',
    email: 'user3@example.com',
    role: 'user',
    status: 'Inactive',
    lastLogin: '2024-01-10 09:15 AM'
  }
];

export const userStorage = {
  // Get all users from localStorage
  getUsers: (): User[] => {
    if (typeof window === 'undefined') return defaultUsers;
    
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        // Initialize with default users if not present
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultUsers));
        return defaultUsers;
      }
      return JSON.parse(stored);
    } catch (error) {
      console.error('Error loading users from localStorage:', error);
      return defaultUsers;
    }
  },

  // Save users to localStorage
  saveUsers: (users: User[]): void => {
    if (typeof window === 'undefined') return;
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    } catch (error) {
      console.error('Error saving users to localStorage:', error);
    }
  },

  // Update a specific user
  updateUser: (updatedUser: User): User[] => {
    const users = userStorage.getUsers();
    const userIndex = users.findIndex(user => user.id === updatedUser.id);
    
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...updatedUser };
      userStorage.saveUsers(users);
    }
    
    return users;
  },

  // Get user by ID
  getUserById: (id: number): User | undefined => {
    const users = userStorage.getUsers();
    return users.find(user => user.id === id);
  }
};
