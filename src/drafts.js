// Keep local, unpublished modules in src/drafts. Only the dev server imports them.
export const drafts = Object.values(import.meta.glob('./drafts/*.js', {
  eager: true, import: 'default',
}));
