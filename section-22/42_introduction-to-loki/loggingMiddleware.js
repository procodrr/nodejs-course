import { pinoHttp } from "pino-http";
import logger from "./logger.js";

const httpLogger = pinoHttp({
  logger,
  customLogLevel: (req, res, err) => {
    if (res.statusCode >= 500 || err) return "error";
    if (res.statusCode >= 400) return "warn";
    return "info";
  },
  customProps: (req, res) => {
    return {
      method: req.method,
      statusCode: res.statusCode,
      route: req.route?.path || req.url,
    };
  },
});

export default httpLogger;
