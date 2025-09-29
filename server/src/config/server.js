// require("dotenv").config();
// const express = require("express");
// const cors = require("cors");
// const morgan = require("morgan");   
// const routes = require("../routes/index");

// const app = express();
// const port = process.env.API_PORT || 8085;

// app.use(express.urlencoded({ extended: true }));
// app.use(express.json({ limit: "50mb" }));
// app.use(cors());
// app.use(morgan("tiny"));

// // database connection
// require("./database");

// app.use("/api", routes);

// app.listen(port, () => {
//     console.log(`API is running on http://localhost:${port}`);
// });


require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const routes = require("../routes/index");

const app = express();
const port = process.env.API_PORT || 8085;

// Use CORS and logging globally
app.use(cors());
app.use(morgan("tiny"));

// Use urlencoded for normal routes
app.use(express.urlencoded({ extended: true }));

// ⚠️ Do NOT use express.json() globally if you have Stripe webhook
// We'll use express.json() only for non-webhook routes

// Stripe webhook route must come BEFORE express.json()
const stripeRoutes = require("../routes/stripe/stripe");
app.use("/api/stripe/webhook", express.raw({ type: "application/json" }), stripeRoutes);

// Now use express.json() for all other API routes
app.use(express.json({ limit: "50mb" }));

// Database connection
require("./database");

// Other API routes
app.use("/api", routes);

app.listen(port, () => {
  console.log(`API is running on http://localhost:${port}`);
});
