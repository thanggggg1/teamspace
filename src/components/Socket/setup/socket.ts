import io from "socket.io-client";
import base64 from "base-64";

export const setupSocket = (
  url: string,
  params: {
    ns: string;
    id: string;
    access_token: string;
    client_key: string;
    type: string;
  }
) => {
  const token = base64.encode(JSON.stringify(params))

  try {
    return io(url, {
      query: {
        token,
        type: params.type,
      },
      path: "/socket.io",
      reconnection: true,
      reconnectionAttempts: 200,
      reconnectionDelay: 5000,
      reconnectionDelayMax: 10000,
      transports: ['websocket'],
    })
  } catch (e) {
    console.log("e", e);
    return null;
  }
}
