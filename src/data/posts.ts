export type Post = {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  author: string;
  tags: string[];
};

const Posts: Post[] = [
  {
    id: 1,
    title: "Getting Started with React Router",
    content:
      "Learn the fundamentals of client-side routing in React, including BrowserRouter, Routes, and Route components. This post walks you through setting up your first navigation.",
    createdAt: new Date("2023-06-01T10:00:00Z"),
    author: "Alice Johnson",
    tags: ["react", "routing"],
  },
  {
    id: 2,
    title: "Understanding useNavigate in Depth",
    content:
      "Programmatic navigation is essential for redirects after form submissions and auth flows. This post explores useNavigate, its options, and common pitfalls.",
    createdAt: new Date("2023-06-02T12:00:00Z"),
    author: "Bob Smith",
    tags: ["react", "hooks"],
  },
  {
    id: 3,
    title: "Layout Routes and the Outlet Pattern",
    content:
      "Layout routes let you share headers, footers, and sidebars across pages. Learn how the Outlet component renders child routes inside a shared shell.",
    createdAt: new Date("2023-06-03T14:00:00Z"),
    author: "Charlie Davis",
    tags: ["react", "patterns"],
  },
  {
    id: 4,
    title: "useParams: Reading URL Segments",
    content:
      "Dynamic routes like /posts/:id require reading URL parameters. Discover how useParams() extracts values and how to handle missing or invalid IDs.",
    createdAt: new Date("2023-06-04T09:30:00Z"),
    author: "Diana Prince",
    tags: ["react", "hooks"],
  },
  {
    id: 5,
    title: "Query Strings with useSearchParams",
    content:
      "Search params power filters, pagination, and shareable state. Learn to read and update query strings using the useSearchParams hook.",
    createdAt: new Date("2023-06-05T11:15:00Z"),
    author: "Ethan Hunt",
    tags: ["react", "routing"],
  },
  {
    id: 6,
    title: "Protected Routes and Auth Guards",
    content:
      "Not every page should be accessible to every user. This post shows how to build a ProtectedRoute wrapper that redirects unauthenticated visitors.",
    createdAt: new Date("2023-06-06T08:45:00Z"),
    author: "Fiona Gallagher",
    tags: ["react", "auth"],
  },
  {
    id: 7,
    title: "Lazy Loading Routes for Performance",
    content:
      "Large apps shouldn't ship every page in one bundle. Use React.lazy and Suspense to load route components on demand and cut initial load time.",
    createdAt: new Date("2023-06-07T13:20:00Z"),
    author: "George Miller",
    tags: ["react", "performance"],
  },
  {
    id: 8,
    title: "Nested Routes Explained",
    content:
      "Nested routes mirror your UI hierarchy. Learn how parent routes render children and how to structure complex navigational trees cleanly.",
    createdAt: new Date("2023-06-08T15:00:00Z"),
    author: "Hannah Lee",
    tags: ["react", "routing"],
  },
  {
    id: 9,
    title: "Handling 404 Pages Gracefully",
    content:
      "A custom NotFound page keeps users oriented when they hit a bad URL. Learn the wildcard '*' route pattern and how to offer helpful next steps.",
    createdAt: new Date("2023-06-09T10:10:00Z"),
    author: "Ivan Petrov",
    tags: ["react", "ux"],
  },
  {
    id: 10,
    title: "Passing Data Between Routes",
    content:
      "From location.state to URL params, there are many ways to pass data across pages. Compare approaches and learn when each is the right tool.",
    createdAt: new Date("2023-06-10T12:40:00Z"),
    author: "Julia Roberts",
    tags: ["react", "patterns"],
  },
  {
    id: 11,
    title: "The Rules of Hooks",
    content:
      "Hooks must be called at the top level of a component — never inside loops, conditions, or callbacks. Breaking this rule causes confusing runtime errors.",
    createdAt: new Date("2023-06-11T09:00:00Z"),
    author: "Kevin Hart",
    tags: ["react", "hooks"],
  },
  {
    id: 12,
    title: "Controlled vs Uncontrolled Forms",
    content:
      "Controlled inputs store their value in React state, while uncontrolled inputs rely on the DOM. Understand the trade-offs and pick the right pattern.",
    createdAt: new Date("2023-06-12T14:25:00Z"),
    author: "Laura Chen",
    tags: ["react", "forms"],
  },
  {
    id: 13,
    title: "useEffect Cleanup Functions",
    content:
      "Timers, subscriptions, and event listeners must be cleaned up to avoid memory leaks. Learn how to return a cleanup function from useEffect.",
    createdAt: new Date("2023-06-13T11:30:00Z"),
    author: "Michael Brown",
    tags: ["react", "hooks"],
  },
  {
    id: 14,
    title: "TypeScript with React Router",
    content:
      "Type-safe routes catch bugs at compile time. Learn to type route params, location state, and navigation options for a smoother developer experience.",
    createdAt: new Date("2023-06-14T16:00:00Z"),
    author: "Nina Patel",
    tags: ["react", "typescript"],
  },
  {
    id: 15,
    title: "Active Link Styling with NavLink",
    content:
      "NavLink automatically applies an active class when its route matches. Use it to highlight the current page in your navigation menu.",
    createdAt: new Date("2023-06-15T10:20:00Z"),
    author: "Oscar Wilde",
    tags: ["react", "styling"],
  },
  {
    id: 16,
    title: "Building a Breadcrumb Component",
    content:
      "Breadcrumbs help users understand where they are in a nested app. Learn to build one dynamically using useLocation and route matching.",
    createdAt: new Date("2023-06-16T13:45:00Z"),
    author: "Paula Abdul",
    tags: ["react", "ux"],
  },
  {
    id: 17,
    title: "Redirects with the Navigate Component",
    content:
      "Sometimes you need to redirect declaratively inside JSX. The Navigate component handles this cleanly, including replace-mode navigation.",
    createdAt: new Date("2023-06-17T09:15:00Z"),
    author: "Quentin Tarantino",
    tags: ["react", "routing"],
  },
  {
    id: 18,
    title: "Scroll Restoration Between Routes",
    content:
      "SPAs don't always scroll to the top when navigating. Learn to manage scroll position with useLocation and restore expected user behavior.",
    createdAt: new Date("2023-06-18T12:00:00Z"),
    author: "Rachel Green",
    tags: ["react", "ux"],
  },
  {
    id: 19,
    title: "Testing Routes with React Testing Library",
    content:
      "Test-driven routing ensures navigations work as expected. Learn to render routes with MemoryRouter and assert on page content after clicks.",
    createdAt: new Date("2023-06-19T15:30:00Z"),
    author: "Sam Wilson",
    tags: ["react", "testing"],
  },
  {
    id: 20,
    title: "Deploying a React Router App",
    content:
      "Client-side routing requires server configuration to avoid 404s on refresh. Learn the right way to deploy to Vercel, Netlify, and GitHub Pages.",
    createdAt: new Date("2023-06-20T11:00:00Z"),
    author: "Tina Turner",
    tags: ["react", "deployment"],
  },
];

const getPostById = (id: number) => {
    return Posts.find(post => post.id === id);
}

export { Posts , getPostById };