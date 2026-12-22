const employees = [
  {
    id: 1,
    firstName: "Rutuja",
    email: "employee1@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Login Page",
        taskDescription:
          "Create a responsive login page using React and Tailwind CSS.",
        taskDate: "2026-12-21",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Navbar",
        taskDescription: "Build a responsive navigation bar for the website.",
        taskDate: "2026-12-18",
        category: "Development",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Design Dashboard",
        taskDescription:
          "Create an admin dashboard layout with sidebar and cards.",
        taskDate: "2026-12-23",
        category: "Design",
      },
    ],
  },
  {
    id: 2,
    firstName: "Priya",
    email: "employee2@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Registration Form",
        taskDescription:
          "Develop a user registration form with proper validation.",
        taskDate: "2026-12-22",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Header Alignment",
        taskDescription:
          "Fix responsive alignment issues in the website header.",
        taskDate: "2026-12-17",
        category: "Bug Fix",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Integrate the employee data API into the dashboard.",
        taskDate: "2026-12-16",
        category: "Development",
      },
    ],
  },
  {
    id: 3,
    firstName: "Amit",
    email: "employee3@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Product Cards",
        taskDescription:
          "Design reusable product cards with images and pricing.",
        taskDate: "2026-12-24",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Footer",
        taskDescription: "Update footer links and social media icons.",
        taskDate: "2026-12-18",
        category: "Development",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Implement Search",
        taskDescription: "Add search functionality to filter employee records.",
        taskDate: "2026-12-25",
        category: "Development",
      },
    ],
  },
  {
    id: 4,
    firstName: "Sneha",
    email: "employee4@gmail.com",
    password: "123",
    taskNumbers: {
      active: 1,
      newTask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Contact Page",
        taskDescription:
          "Build a responsive contact page with contact details.",
        taskDate: "2026-12-22",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Login Validation",
        taskDescription: "Resolve validation issues in the login form.",
        taskDate: "2026-12-19",
        category: "Bug Fix",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Responsive Testing",
        taskDescription:
          "Test the website responsiveness across different devices.",
        taskDate: "2026-12-15",
        category: "Testing",
      },
    ],
  },
  {
    id: 5,
    firstName: "Vikram",
    email: "employee5@gmail.com",
    password: "123",
    taskNumbers: {
      active: 2,
      newTask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Employee Dashboard",
        taskDescription:
          "Create an employee dashboard to display assigned tasks.",
        taskDate: "2026-12-23",
        category: "Development",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Profile UI",
        taskDescription: "Improve the employee profile page design.",
        taskDate: "2026-12-18",
        category: "Design",
      },
      {
        active: true,
        newTask: false,
        completed: false,
        failed: false,
        taskTitle: "Implement Task Filter",
        taskDescription: "Add filters for active, completed and failed tasks.",
        taskDate: "2026-12-26",
        category: "Development",
      },
    ],
  },
];

const admin = [
  {
    id: 1,
    firstName: "Rohit",
    email: "admin@gmail.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));

  return { employees, admin };
};
