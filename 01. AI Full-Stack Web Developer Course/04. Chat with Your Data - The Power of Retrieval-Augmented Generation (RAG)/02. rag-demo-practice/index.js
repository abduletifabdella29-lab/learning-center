import 'dotenv/config';
import express from 'express';
import { db } from './db/db.config.js';

const app = express();
const port = process.env.PORT || 3799;

// Parse incoming JSON request bodies into req.body
app.use(express.json());
// Parse URL-encoded form bodies (e.g. HTML form submissions)
app.use(express.urlencoded({ extended: true }));


// Verify the DB connection before accepting traffic, then start listening
const startServer = async () => {
  try {
    // Grab a connection from the pool to prove the DB is reachable...
    const connection = await db.getConnection();
    // ...then immediately return it to the pool
    connection.release();
    app.listen(port, () => {
      console.log(`RAG demo server running at http://localhost:${port}`);
    });
  } catch (error) {
    // Fail fast: if MySQL is unreachable, don't start a broken server
    console.error(
      'Failed to connect to MySQL. Server not started.',
      error.message,
    );
    process.exit(1);
  }
};

startServer();