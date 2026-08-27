const express = require("express");

const app = express();
const PORT = 3000;

// Centralized log format
function log(level, event, message, extra = {}) {
    const logEntry = {
        timestamp: new Date().toISOString(),
        service: "centralized-logging-demo",
        level: level,
        event: event,
        message: message,
        ...extra
    };

    console.log(JSON.stringify(logEntry));
}

// Log every HTTP request
app.use((req, res, next) => {
    log(
        `${req.method} ${req.url}`,
        {
            method: req.method,
            path: req.url
        }
    );


    next();
});


// Home endpoint
app.get("/", (req, res) => {
    log(
        "INFO",
        "home_request",
        "Home page accessed"
    );

    res.json({
        message: "Centralized Logging Demo Application",
        status: "running"
    });
});

// Health check
app.get("/health", (req, res) => {
    log(
        "INFO",
        "health_check",
        "Health check successful"
    );

    res.json({
        status: "healthy"
    });
});

// Successful operation
app.get("/success", (req, res) => {
    log(
        "INFO",
        "successful_operation",
        "Operation completed successfully"
    );

    res.json({
        status: "success",
        message: "Operation completed successfully"
    });
});

// Intentional application error
app.get("/error", (req, res) => {
    log(
        "ERROR",
        "application_error",
        "Intentional application error generated for monitoring test"
    );

    res.status(500).json({
        status: "error",
        message: "Test error generated"
    });
});

// Simulated database error
app.get("/database-error", (req, res) => {
    log(
        "ERROR",
        "database_connection_failed",
        "Unable to connect to database",
        {
            database: "demo-database"
        }
    );

    res.status(500).json({
        status: "error",
        message: "Database connection failed"
    });
});

// 404 handler
app.use((req, res) => {
    log(
        "WARN",
        "route_not_found",
        `Route ${req.url} was not found`
    );

    res.status(404).json({
        status: "error",
        message: "Route not found"
    });
});

// Start server
app.listen(PORT, () => {
    log(
        "INFO",
        "server_started",
        `Server listening on port ${PORT}`,
        {
            port: PORT
        }
    );
});
