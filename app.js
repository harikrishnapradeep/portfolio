// Import the database function
import { getPostById } from './db.js';

// Example usage
async function main() {
  try {
    // Replace 1 with the actual post ID you want to query
    const postId = 1;
    const post = await getPostById(postId);
    
    if (post) {
      console.log('Post found:', post);
    } else {
      console.log(`No post found with ID: ${postId}`);
    }
  } catch (error) {
    console.error('Error in application:', error);
  }
}

// Run the example
main();
