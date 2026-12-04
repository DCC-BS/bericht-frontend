# Agent Guidelines for Bericht Generator Frontend

## Essential Commands

All tasks run through [mise](https://mise.jdx.dev/) (`mise tasks` lists them).

### Development

- `mise run dev` - Start development server (http://localhost:3000)
- `mise run dummy` - Start with dummy backend responses (no backend needed)
- `mise run build` - Production build
- `mise run tsc` - TypeScript type checking (strict mode enabled)

### Linting & Formatting

- `mise run lint` - Format code with Biome
- `mise run check` - Check and fix linting issues

### Testing

- `mise run test` - Run all Vitest unit tests
- `mise run test:watch` - Run tests in watch mode
- `mise run test:coverage` - Generate coverage report

### Docker

- `mise run docker:up` - Start backend dev containers (LLM, Whisper, backend)
- `mise run docker:down` - Stop dev containers

## Code Style Guidelines

### Naming Conventions

- **Pages**: kebab-case (e.g., `user-profile.vue`)
- **Components**: PascalCase (e.g., `UserProfileCard.vue`)
- **Other TS files**: camelCase (e.g., `formatDate.ts`, `userService.ts`)
- **Server API files**: kebab-case (e.g., `user-profile.get.ts`)

### Vue & TypeScript

- **Use Composition API exclusively** with `<script setup lang="ts">`
- **Function declarations only** (not arrow functions):

  ```ts
  function increment() { count.value++ }
  ```
- **Never use `any`** - use specific types, `unknown`, or `never`
- **Use `unknown` with validation** when type is uncertain:

  ```ts
  catch (error: unknown) {
    if (error instanceof Error) console.error(error.message);
  }
  ```
- **Use `never`** for unreachable code paths
- **Prefer narrow, precise types** over broad ones
- **Define reusable types** in `/types` folder
- **Use non-null refs**: `const name = ref('')` (not `ref(null)`)
- **Prefer `undefined` over `null`**
- **Explicit types** for function parameters and return types
- **Async/await** over promise chains
- **Always use semicolons**
- **Add comments** to all code

### Composables

- **Name composables starting with `use`** (e.g., `useCounter`, `useUser`)
- **Each composable** should expose a main `use*` function
- **Place Vue-reactive composables** in `/composables`
- **Non-Vue logic** goes in `/utils` or `/services` instead

### Utilities & Services

- **Framework-agnostic functions** go in `/utils`
- **API/business logic** goes in `/services`
- **Keep concerns separated** by folder

### Formatting (Biome)

- **4 space indentation**
- **Double quotes** for strings
- Self-closing elements where possible
- Organize imports automatically enabled
- **Always run `mise run check`** before committing

### Project Structure

```
app/
 ├─ assets/          - CSS
 ├─ components/      - Vue components (PascalCase)
 ├─ composables/     - Vue composition functions (useXxx)
 ├─ models/          - Domain models
 ├─ pages/           - Route pages (kebab-case)
 ├─ plugins/         - Nuxt plugins (DI service registration)
 ├─ services/        - Service classes and IndexedDB queries
 └─ utils/           - Framework-agnostic utilities
server/
 ├─ api/             - API endpoints proxying the backend (kebab-case)
 └─ utils/           - apiHandler and dummy data
shared/
 └─ types/           - Types shared by app and server
tests/
 └─ unit/            - Unit tests (*.test.ts)
```

### Services & Dependency Injection

- Services are classes registered in `app/plugins/service-registrant-plugin.ts`
- Each service declares `static $injectKey` and `static $inject` (its dependencies)
- Resolve services in components/composables with `useService(ServiceClass)`

### Testing Patterns

- Use Vitest globals (describe, it, expect, vi) - no imports needed
- Mock dependencies with vi.fn()
- Arrange/Act/Assert pattern in tests
- Test files end with `.test.ts`

### API Routes

- Use `apiHandler` from `server/utils/apiHandler.ts` (built on the `backend_communication` layer)
- Pattern: `apiHandler.withMethod("POST").withBodyProvider(...).withDummyFetcher(dummy).build("/path")`
- Validate request bodies with Zod
- Client calls send the `X-Client-Id` header (`apiHeaders()` from `app/utils/clientId.ts`)

### Logging

- Use `useLogger()` (client) / `getEventLogger(event)` (server) from the logger layer
- Pino style: `logger.error({ error }, "Message")`

### Styling

- **Tailwind CSS** for all styling
- **Lucide icons** from lucide.dev (use `i-lucide-*` class)

### Dependencies

- **Bun** for package management (not npm/yarn)
- Nuxt 4 with TypeScript
- Nuxt UI components

### Import Aliases (DCC Standards)

- `~/` → `/app` directory (primary alias)
- `~~/` → Root directory
- `#shared` → Shared code (client & server)
