/** Public path for a blog entry. Some posts live outside /blog/. */
export function postPath(post: { id: string; data: { permalink?: string } }): string {
  const path = post.data.permalink ?? `/blog/${post.id}/`;
  return path.endsWith('/') ? path : `${path}/`;
}
