import { WebSocketServer } from "ws";

const PORT = 8080;
const wss = new WebSocketServer({ port: PORT });

let clients = [];

wss.on("connection", (ws) => {
  clients.push(ws);
  console.log("Novo cliente conectado. Total:", clients.length);

  ws.on("message", (msg) => {
    const message = msg.toString();
    console.log("Mensagem recebida:", message);

    // Envia a todos os clientes conectados
    clients.forEach((client) => {
      if (client.readyState === ws.OPEN) {
        client.send(message);
      }
    });
  });

  ws.on("close", () => {
    clients = clients.filter((c) => c !== ws);
    console.log("Cliente desconectado. Restantes:", clients.length);
  });
});

console.log(`🚀 Servidor WebSocket rodando em ws://localhost:${PORT}`);
