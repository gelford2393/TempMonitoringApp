# TempMonitoringApp

A React Native + TypeScript proof-of-concept for monitoring refrigerated beer containers for a craft brewery's delivery.

## Highlights

- Modern React Native project using TypeScript
- Modular, maintainable component structure (BeerCard, BeerHeader, BeerList, etc.)
- Real-time temperature status with color coding (green/red)
- Add/view beers with name, temp range, and image
- Navigation structure
- Easy to extend for future features

## Q & A

**1. How does navigation work in this app?**  
A: Navigation is handled using Expo Router, which works similarly to Next.js page-based routing. Each file in the `app/` directory becomes a route, making it easy to add or modify screens.

**2. How can I handle the state of the beers? Should I use Zustand or TanStack Query?**  
A: For this spike, local state is used for simplicity. For a scalable production app, consider Zustand for state management and React TanStack Query for API data fetching/caching.

**3. How does designing in CSS work in React Native?**  
A: Styling is done using JavaScript objects, similar to CSS-in-JS. You define styles as objects (using `StyleSheet.create`) and apply them to components. While the syntax is similar to CSS, some names are camelCased (e.g., `backgroundColor` instead of `background-color`).

## What to Improve Next

1. Integrate React TanStack Query for robust API handling
2. Use React Hook Form with Yup or Zod for form validation
3. Consider a design library (e.g., NativeBase, Tamagui) for consistent UI
4. Add a global state store (e.g., Zustand, Redux)
5. Extract and reuse custom hooks
6. Organize utility files (local and global)
7. Further separate components to minimize unnecessary re-renders
8. Optimize performance (memoization, virtualization, etc.)
9. Add tests (unit, integration, E2E)
10. Add error/loading states and user feedback
11. Implement authentication and user roles if needed
12. Polish UI/UX and accessibility

## Assumptions & Decisions

- The app is a frontend spike, so only local state is used for beers.
- API integration is mocked; real API calls can be added easily.
- The structure is designed for clarity and maintainability.
- Delete functionality is present for demo purposes but can be removed to match the brief.

## How to Run

1. Clone the repo
2. Run `npm install`
3. Start the app: `npx expo start`

## Notes

- I had no prior experience with React Native before this project, so I dedicated extra hours to learning via YouTube, documentation, and with the assistance of AI tools.
- This project is a foundation for future development. The codebase is intentionally simple and modular to make it easy for the team to extend.
