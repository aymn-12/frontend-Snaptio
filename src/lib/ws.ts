export type WSMessage =
  | { type: "progress"; downloadId: string; progress: number; eta: string; speed: string }
  | { type: "done"; downloadId: string; title: string; fileSize: number }
  | { type: "failed"; downloadId: string; error: string };

let ws: WebSocket | null = null;
let retryDelay = 1000;

export const connectWS = (token: string, onMessage: (data: WSMessage) => void) => {
  if (typeof window === "undefined") return;
  if (ws?.readyState === WebSocket.OPEN || ws?.readyState === WebSocket.CONNECTING) return;

  const url = `${process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:5000"}/ws`;
  ws = new WebSocket(url);

  ws.onopen = () => {
    retryDelay = 1000;
    ws?.send(JSON.stringify({ type: "auth", token }));
  };

  ws.onmessage = (e) => {
    try {
      const data = JSON.parse(e.data);
      onMessage(data);
    } catch (err) {
      console.error("WS Parse Error", err);
    }
  };

  ws.onclose = (e) => {
    if (e.code !== 4001) {
      setTimeout(() => {
        retryDelay = Math.min(retryDelay * 2, 30000);
        connectWS(token, onMessage);
      }, retryDelay);
    }
  };
};

export const disconnectWS = () => {
  ws?.close();
  ws = null;
};
