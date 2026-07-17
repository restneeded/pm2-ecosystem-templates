/** Clustered HTTP API (stateless handlers only). */
module.exports = {
  apps: [
    {
      name: "app-api-cluster",
      cwd: "/opt/app/api",
      script: "dist/index.js",
      instances: "max",
      exec_mode: "cluster",
      autorestart: true,
      max_memory_restart: "350M",
      env: {
        NODE_ENV: "production",
        PORT: "4000",
        HOST: "127.0.0.1",
      },
    },
  ],
};
