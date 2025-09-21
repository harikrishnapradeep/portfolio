import { neon } from '@netlify/neon';

// Initialize the Neon client
const sql = neon(process.env.NETLIFY_DATABASE_URL);

export async function getPostById(postId) {
  try {
    // The sql template tag automatically handles parameterized queries
    const [post] = await sql`SELECT * FROM posts WHERE id = ${postId}`;
    return post || null;
  } catch (error) {
    console.error('Error fetching post:', error);
    throw error;
  }
}

// Example usage:
// const post = await getPostById(1);
// console.log(post);
