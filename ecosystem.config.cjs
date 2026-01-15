module.exports = {
  apps: [
    {
      name: "vite-react-typescript-starter",
      script: "npm",
      args: "run preview",
      env: {
        NODE_ENV: "production",
        PORT: 45000
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "1G"
    }
  ]
}; 