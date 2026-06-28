module.exports = {
  apps: [{
    name: 'nanning-guide-api',
    script: 'src/index.js',
    cwd: '/root/nanning-guide-api',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '512M',
    env: {
      NODE_ENV: 'production',
    },
  }],
}
