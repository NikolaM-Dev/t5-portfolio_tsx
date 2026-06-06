export type BlogPost = {
  content: string;
  date: string;
  excerpt: string;
  id: string;
  title: string;
};

export const blogPosts: Array<BlogPost> = [
  {
    id: 'getting-started-with-tanstack-start',
    title: 'Getting Started with TanStack Start',
    excerpt:
      'Learn how file-based routing, loaders, and server functions fit together in a TanStack Start application.',
    date: '2026-05-28',
    content: `TanStack Start provides the building blocks for creating full-stack React applications.

Its file-based router turns files in the routes directory into type-safe routes. Each route can define how data is loaded before its component renders, which keeps data requirements close to the page that uses them.

Start with a small route, add a loader when the page needs data, and introduce server functions when an operation must run securely on the server.`,
  },
  {
    id: 'type-safe-dynamic-routes',
    title: 'Type-Safe Dynamic Routes',
    excerpt: 'Use route parameters to build detail pages without giving up type safety.',
    date: '2026-05-21',
    content: `Dynamic routes let one component render many resources. A file named $postId.tsx creates a route parameter called postId.

TanStack Router infers that parameter from the route path. The route can read it in a loader to find the requested post, and the component can consume the loader result without redefining its type.

When creating links, pass the destination and its params separately. The router then checks that every required parameter is present.`,
  },
  {
    id: 'why-route-loaders-matter',
    title: 'Why Route Loaders Matter',
    excerpt:
      'Move data fetching out of components and make every route responsible for its own data.',
    date: '2026-05-14',
    content: `A route loader runs before its component renders. This gives the router a chance to fetch data, handle errors, and prepare the page during navigation.

Loaders also make components easier to understand. Instead of coordinating loading state and requests inside an effect, a component receives data that is already associated with the current route.

For mock data, a loader can read directly from an in-memory array. The same route can later call an API without changing the component's responsibility.`,
  },
  {
    id: 'building-a-simple-blog',
    title: 'Building a Simple Blog',
    excerpt: 'Connect an index route and a dynamic post route using a shared data source.',
    date: '2026-05-07',
    content: `A basic blog needs two routes: an index that lists posts and a detail page that displays one post.

Keep the post data in a separate module so both routes use the same source. The index route can map over every post, while the detail route can find one by its id.

This structure is intentionally small, but it establishes the same boundaries used by applications backed by a database or content management system.`,
  },
];
