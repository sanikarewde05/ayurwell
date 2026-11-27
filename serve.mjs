import { createServer } from 'vite';

async function start() {
  const server = await createServer({
    server: {
      port: 5173,
      host: true,
    },
  });
  await server.listen();
  console.log('AYURWELL_SERVER_READY_PORT_5173');
  server.printUrls();
}

start().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

