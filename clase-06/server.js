import app from "./src/app.js";
import env from "./config/env.config.js";
import { connectDB } from "./config/database.config.js";

const PORT = env.port;
// run

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () =>
      console.log(`Server running on port http://localhost:${PORT}`),
    );
  } catch (error) {
    console.error("Error al iniciar el servidor:", error.message);
    process.exit(1);
  }
};

startServer()