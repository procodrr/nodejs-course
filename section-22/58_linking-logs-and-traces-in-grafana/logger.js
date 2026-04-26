import pino from "pino";

const logger = pino({
  transport: {
    targets: [
      {
        target: "pino/file",
        options: {
          destination: "C:\\Users\\anura\\OneDrive\\Desktop\\files\\web-dev\\nodejs-course\\section-22\\45_sending-express-app-logs-to-loki\\logs\\app.log",
          mkdir: true,
        },
      },
    ],
  },
});

export default logger;
