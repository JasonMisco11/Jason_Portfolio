/** Path of a file in /public, including the folder the site is served from, if any. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
