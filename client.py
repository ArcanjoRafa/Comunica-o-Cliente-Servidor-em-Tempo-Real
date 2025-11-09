import asyncio
import websockets
import time

SERVER_URI = "ws://localhost:8080"

async def chat_client():
    async with websockets.connect(SERVER_URI) as websocket:
        print("Conectado ao servidor WebSocket.")
        print("Digite mensagens e pressione Enter. Digite 'sair' para encerrar.\n")

        async def receiver():
            async for msg in websocket:
                print(f"\nMensagem recebida: {msg}")

        asyncio.create_task(receiver())

        while True:
            msg = input("> ")
            if msg.lower() == "sair":
                print("Encerrando conexão...")
                time.sleep(3)
                break
            await websocket.send(msg)

asyncio.run(chat_client())
