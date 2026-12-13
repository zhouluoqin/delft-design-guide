// Serve the same image files in Vite and in the static build.
export const asset = (path: string) => (import.meta.env.DEV ? './docs/' : './') + path
