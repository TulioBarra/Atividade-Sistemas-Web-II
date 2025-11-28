const express = require("express");
const app = express();

app.use(express.json());

// Rotas
const eventsRoutes = require("./modules/events/events.routes");
const salesRoutes = require("./modules/sales/sales.routes");

app.use("/events", eventsRoutes);
app.use("/sales", salesRoutes);

module.exports = app;
