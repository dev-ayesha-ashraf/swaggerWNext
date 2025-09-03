// swagger.js
import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Next.js API Docs",
      version: "1.0.0",
      description: "Swagger UI with Next.js App Router",
    },
  },
  apis: ["**/app/api/**/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);
export default swaggerSpec;
