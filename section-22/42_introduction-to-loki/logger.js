import pino from "pino";

const logger = pino({
  // formatters: {
  //   level(level) {
  //     return { level };
  //   },
  // },
  transport: {
    // target: "pino/file",
    // options: {
    //   destination: "./logs/app.log",
    //   mkdir: true,
    // },
    targets: [
      {
        target: "pino-loki",
        options: {
          host: "http://localhost:3100",
          labels: {
            service_name: "backend-api",
          },
          propsToLabels: ["method", "statusCode", "route"],
        },
      },
      {
        target: "pino/file",
        options: {
          destination: "./logs/app.log",
          mkdir: true,
        },
      },
      {
        target: "pino-pretty",
        options: {
          destination: 1,
          translateTime: "SYS:dd-mm-yyyy HH:MM:ss",
        },
      },
    ],
  },
});

export default logger;
