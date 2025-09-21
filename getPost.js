const { neon } = require('@netlify/neon');
const { Handler } = require('@netlify/functions');

const handler = async (event) => {
  // Only allow GET requests
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method Not Allowed' }),
    };
  }

  try {
    // Get the postId from query parameters
    const { postId } = event.queryStringParameters;
    
    if (!postId) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'postId is required' }),
      };
    }

    // Initialize the Neon client with your database URL
    const sql = neon(process.env.NETLIFY_DATABASE_URL);
    
    // Query the database
    const [post] = await sql`SELECT * FROM posts WHERE id = ${postId}`;
    
    if (!post) {
      return {
        statusCode: 404,
        body: JSON.stringify({ error: 'Post not found' }),
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify(post),
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*', // For development only
        'Access-Control-Allow-Methods': 'GET',
      },
    };
  } catch (error) {
    console.error('Database error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal Server Error' }),
    };
  }
};

module.exports = { handler };
