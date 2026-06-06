# Module 1.4 Practice Roadmap

## Goal

Build a small multi-page TanStack Start site using the concepts from `04-basic-routing.md`.

Final route structure:

```txt
snpx @tanstack/cli@latest createrc/routes/
├── __root.tsx
├── index.tsx
├── about.tsx
├── contact.tsx
├── $.tsx
├── blog/
│   ├── index.tsx
│   └── $postId.tsx
└── dashboard/
    ├── _layout.tsx
    ├── index.tsx
    ├── analytics.tsx
    └── settings.tsx
```

## 1. Create Or Open Your Practice App

- [x] Create a new TanStack Start app if you do not already have one ✅ 2026-06-01
- [x] Run the dev server ✅ 2026-06-01
- [x] Open the app in the browser ✅ 2026-06-01
- [x] Confirm route changes hot reload correctly ✅ 2026-06-01

Suggested app name:

```bash
portfolio-routing-practice
```

## 2. Build The Root Layout

Work in:

```txt
src/routes/__root.tsx
```

- [x] Add a root HTML structure ✅ 2026-06-01
- [x] Add a header ✅ 2026-06-01
- [x] Add a navigation menu ✅ 2026-06-01
- [x] Add links to `/`, `/about`, `/blog`, `/contact`, and `/dashboard` ✅ 2026-06-01
- [x] Add active link styling with `activeProps` ✅ 2026-06-01
- [x] Add a main content area ✅ 2026-06-01
- [x] Render child routes with `<Outlet />` ✅ 2026-06-01
- [x] Add a footer ✅ 2026-06-01

You are practicing:

- `createRootRoute`
- `<Link />`
- `<Outlet />`
- `activeProps`
- shared layouts

## 3. Build Static Pages

Create these files:

```txt
src/routes/index.tsx
src/routes/about.tsx
src/routes/contact.tsx
```

- [x] Home page: add a heading, short intro, and links/cards to other pages ✅ 2026-06-06
- [x] About page: add background, skills, or learning goals ✅ 2026-06-01
- [x] Contact page: add a UI-only form with name, email, and message fields ✅ 2026-06-06

You are practicing:

- `createFileRoute("/")`
- `createFileRoute("/about")`
- `createFileRoute("/contact")`
- basic route components
- route-to-file mapping

## 4. Build The Blog List

Create:

```txt
src/routes/blog/index.tsx
```

- [x] Create mock blog post data ✅ 2026-06-06
- [ ] Show at least 3 blog posts
- [ ] Each post should have an id, title, excerpt, and date
- [ ] Link each post to `/blog/$postId`
- [ ] Use the `params` prop when linking to dynamic routes

Example route target:

```tsx
<Link to="/blog/$postId" params={{ postId: post.id }}>
  Read post
</Link>
```

You are practicing:

- nested route folders
- `/blog`
- dynamic route links
- type-safe `params`

## 5. Build The Blog Detail Page

Create:

```txt
src/routes/blog/$postId.tsx
```

- [ ] Read `postId` from route params
- [ ] Find the matching post from mock data
- [ ] Display the full post
- [ ] Add a "Back to blog" link
- [ ] Throw an error if the post does not exist
- [ ] Add an `errorComponent`

You are practicing:

- dynamic route files with `$`
- `Route.useParams()`
- `loader`
- `Route.useLoaderData()`
- `errorComponent`

## 6. Add A Dashboard Layout

Create:

```txt
src/routes/dashboard/_layout.tsx
```

- [ ] Add a dashboard shell layout
- [ ] Add a sidebar
- [ ] Add sidebar links to `/dashboard`, `/dashboard/analytics`, and `/dashboard/settings`
- [ ] Add active styling for sidebar links
- [ ] Render nested dashboard pages with `<Outlet />`

You are practicing:

- layout routes
- `_layout.tsx`
- nested route UI
- section-specific navigation

## 7. Add Dashboard Pages

Create:

```txt
src/routes/dashboard/index.tsx
src/routes/dashboard/analytics.tsx
src/routes/dashboard/settings.tsx
```

- [ ] Dashboard home: show 3 stat cards
- [ ] Analytics: show mock chart/stat placeholders
- [ ] Settings: show a UI-only settings form

You are practicing:

- nested dashboard routes
- shared dashboard layout
- route-specific page content

## 8. Add A 404 Page

Create:

```txt
src/routes/$.tsx
```

- [ ] Add a "Page not found" message
- [ ] Add a link back to `/`
- [ ] Test it with a random URL like `/does-not-exist`

You are practicing:

- catch-all routes
- not-found handling

## 9. Add Loading State Practice

Pick one route, for example:

```txt
src/routes/blog/index.tsx
```

- [ ] Add a `loader`
- [ ] Simulate a small delay
- [ ] Add a `pendingComponent`
- [ ] Confirm the loading UI appears

You are practicing:

- route loaders
- pending UI
- async route behavior

## 10. Final Self-Check

- [ ] Can you explain why `__root.tsx` wraps the whole app?
- [ ] Can you explain why `_layout.tsx` does not add a URL segment?
- [ ] Can you explain why `$postId.tsx` creates a dynamic route?
- [ ] Can you navigate with `<Link />` instead of `<a>`?
- [ ] Can you use `activeProps`?
- [ ] Can you use `<Outlet />` correctly?
- [ ] Can you use route params?
- [ ] Can you use a loader?
- [ ] Can you show an error page for missing data?

## Extra Resources

The lesson covers most of the routing ideas, but these resources fill the gaps you may hit while implementing:

- [Official TanStack Start routing guide](https://tanstack.dev/start/latest/docs/framework/react/guide/routing)
  Use this for Start-specific routing structure, `HeadContent`, `Scripts`, `Outlet`, and generated route tree details.

- [Official TanStack Router file-based routing guide](https://tanstack.com/router/v1/docs/framework/react/routing/file-based-routing)
  Use this when route filenames feel confusing.

- [Official TanStack Router routing concepts](https://tanstack.com/router/latest/docs/framework/react/routing/routing-concepts)
  Use this for `createFileRoute`, route params, pathless layouts, and nested route behavior.

- [Tailwind CSS docs](https://tailwindcss.com/docs/styling-with-utility-classes)
  Use this only for styling. Do not let styling slow down the routing practice.

## Recommended Order

Implement sections 1-5 first. That gives you the main mental model. Then add the dashboard layout after the blog works.
