/** API (Express) + dashboard (Next/Vite start or node server). */
module.exports = {
  apps: [
    {
      name: "app-api",
      cwd: "/opt/app/api",
      script: "dist/index.js",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "400M",
      env: {
        NODE_ENV: "production",
        PORT: "4000",
        HOST: "127.0.0.1",
      },
    },
    {
      name: "app-dashboard",
      cwd: "/opt/app/dashboard",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000 -H 127.0.0.1",
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: "3000",
      },
    },
  ],
};
