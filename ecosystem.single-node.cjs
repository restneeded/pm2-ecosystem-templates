/** Single Node process (game server, Discord bot, worker). */
module.exports = {
  apps: [
    {
      name: "app-server",
      cwd: "/opt/app/server",
      script: "dist/index.js",
      autorestart: true,
      max_memory_restart: "256M",
      env: {
        NODE_ENV: "production",
        PORT: "4101",
        HOST: "127.0.0.1",
      },
    },
  ],
};
