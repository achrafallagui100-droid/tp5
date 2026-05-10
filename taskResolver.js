// taskResolver.js

// 1. Mock User Data
let users = [
  { id: '1', username: 'alice_dev' },
  { id: '2', username: 'bob_tester' }
];

// 2. Mock Task Data (Includes duration and userId)
let tasks = [
  {
    id: '1',
    title: ' Front-end development for e-commerce websites',
    description: ' Create a responsive user interface using React and Redux for an e-commerce website.',
    completed: false,
    duration: 10,
    userId: '1' 
  },
  {
    id: '2',
    title: 'Back-end development for user authentication',
    description: " Implement an authentication and authorization system for application using Node.js, Express, and Passport.js",
    completed: false,
    duration: 15,
    userId: '1' 
  },
  {
    id: '3',
    title: 'Testing and Quality Assurance for Web Applications',
    description: ' Develop and execute complete test plans and test cases.',
    completed: false,
    duration: 5,
    userId: '2' 
  },
];

const taskResolver = {
  Query: {
    task: (_, { id }) => tasks.find(task => task.id === id),
    tasks: () => tasks,
    user: (_, { id }) => users.find(user => user.id === id),
    users: () => users,
  },
  
  // Field Resolvers to handle the nested relationships
  Task: {
    user: (parent) => users.find(user => user.id === parent.userId)
  },
  User: {
    tasks: (parent) => tasks.filter(task => task.userId === parent.id)
  },

  // ONLY ONE MUTATION BLOCK!
  Mutation: {
    addUser: (_, { username }) => {
      const newUser = { id: String(users.length + 1), username };
      users.push(newUser);
      return newUser;
    },
    
    // addTask now includes both duration and userId
    addTask: (_, { title, description, completed, duration, userId }) => {
      const task = {
        id: String(tasks.length + 1),
        title,
        description,
        completed,
        duration,
        userId
      };
      tasks.push(task);
      return task;
    },
    
    completeTask: (_, { id }) => {
      const taskIndex = tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        tasks[taskIndex].completed = true;
        return tasks[taskIndex];
      }
      return null;
    },

    // Added from Step 12
    changeDescription: (_, { id, description }) => {
      const task = tasks.find(task => task.id === id);
      if (task) {
        task.description = description;
        return task;
      }
      return null;
    },
    
    deleteTask: (_, { id }) => {
      const taskIndex = tasks.findIndex(task => task.id === id);
      if (taskIndex !== -1) {
        const deletedTask = tasks[taskIndex];
        tasks.splice(taskIndex, 1); 
        return deletedTask;
      }
      return null; 
    },
  },
};

module.exports = taskResolver;