import {io} from 'socket.io-client';

export const useWebSocket =() => {
    const socket = io('http://localhost:2000', {transports: ['websocket']});
    socket.on('error',
        (error) => {
            console.log(error);
        }
    );
    const [isConnected, setIsConnected] = useState(false);
    const [messages, setMessages] = useState([]);
    socket.on('connect', () => {
        setIsConnected(true);
    });
    socket.on('disconnect', () => {
        setIsConnected(false);
    });
    // Implementation of WebSocket logic here
    return { socket, isConnected, messages }
}