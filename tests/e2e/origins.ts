export const qaPort = Number(process.env.QA_PORT ?? 3502);
if (!Number.isInteger(qaPort) || qaPort < 1024 || qaPort > 65535)
  throw new Error("QA_PORT must be an unprivileged port.");
export const qaOrigin = () => `http://localhost:${qaPort}`;
