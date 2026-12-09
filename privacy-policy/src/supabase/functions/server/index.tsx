import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "jsr:@supabase/supabase-js@2";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Helper function to verify user
async function verifyUser(authHeader: string | null) {
  if (!authHeader) {
    return { error: "No authorization header", user: null };
  }

  const accessToken = authHeader.split(' ')[1];
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL')!,
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!,
  );

  const { data: { user }, error } = await supabase.auth.getUser(accessToken);
  
  if (error || !user) {
    return { error: "Unauthorized", user: null };
  }

  return { error: null, user };
}

// Health check endpoint
app.get("/make-server-9edc58c8/health", (c) => {
  return c.json({ status: "ok" });
});

// Save user scores
app.post("/make-server-9edc58c8/scores", async (c) => {
  try {
    const { error, user } = await verifyUser(c.req.header('Authorization'));
    
    if (error || !user) {
      console.log(`Authorization error while saving scores: ${error}`);
      return c.json({ error: error || "Unauthorized" }, 401);
    }

    const body = await c.req.json();
    const { scores } = body;

    if (!scores) {
      return c.json({ error: "Scores are required" }, 400);
    }

    // Save scores to KV store with user ID as key
    const key = `user_scores:${user.id}`;
    await kv.set(key, {
      userId: user.id,
      email: user.email,
      scores,
      updatedAt: new Date().toISOString(),
    });

    console.log(`Successfully saved scores for user ${user.id}`);
    return c.json({ success: true, message: "Scores saved successfully" });
  } catch (err) {
    console.error(`Error saving scores: ${err}`);
    return c.json({ error: `Failed to save scores: ${err.message}` }, 500);
  }
});

// Get user scores
app.get("/make-server-9edc58c8/scores", async (c) => {
  try {
    const { error, user } = await verifyUser(c.req.header('Authorization'));
    
    if (error || !user) {
      console.log(`Authorization error while fetching scores: ${error}`);
      return c.json({ error: error || "Unauthorized" }, 401);
    }

    const key = `user_scores:${user.id}`;
    const data = await kv.get(key);

    if (!data) {
      // Return default scores if no data found
      return c.json({ 
        scores: {
          wordMatch: 0,
          fillBlank: 0,
          translation: 0,
          letterScramble: 0
        }
      });
    }

    console.log(`Successfully fetched scores for user ${user.id}`);
    return c.json({ scores: data.scores });
  } catch (err) {
    console.error(`Error fetching scores: ${err}`);
    return c.json({ error: `Failed to fetch scores: ${err.message}` }, 500);
  }
});

Deno.serve(app.fetch);