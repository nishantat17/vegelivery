import { serve } from "@hono/node-server";
import app from "./app.js";

const PORT = process.env.PORT;

serve(
    {
        fetch: app.fetch,
        port: 8000,
    },
    (info) => {
        console.log(`Server is running on http://localhost:${info.port}`);
    },
);
