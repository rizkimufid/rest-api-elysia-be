import "dotenv/config";
import { app } from "./app";
import { env } from "./config/env";

app.listen(env.PORT);

console.log(
  `🦊 Server is running at http://localhost:${env.PORT}`
);
console.log(
  `📄 OpenAPI docs available at http://localhost:${env.PORT}/openapi`
);
