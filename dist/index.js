import { createServer } from "./server.js";
const PORT = process.env.PORT || 8080;
const server = createServer().listen(PORT, () => {
    console.log(`🚀 server ready at: http://localhost:${PORT}`);
});
const exitHandler = () => {
    if (server) {
        server.close(() => {
            console.log("Server closed");
            process.exit(1);
        });
    }
    else {
        process.exit(1);
    }
};
const unexpectedErrorHandler = (error) => {
    console.error(error);
    exitHandler();
};
process.on("uncaughtException", unexpectedErrorHandler);
process.on("unhandledRejection", unexpectedErrorHandler);
process.on("SIGTERM", () => {
    console.info("SIGTERM received");
    if (server) {
        server.close();
    }
});
