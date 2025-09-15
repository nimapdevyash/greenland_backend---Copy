const redis = require('redis');
require('dotenv').config();

const client = redis.createClient({
    socket: {
        host: process.env.REDIS_HOST,
        port: process.env.REDIS_PORT
    },
});

client.on('connect', () => console.log('Redis connected'));
client.on('ready', () => console.log('Redis ready'));
client.on('error', (err) => console.error('Redis error:', err));
client.on('end', () => console.log('Redis connection closed'));

async function connectToRedis() {
    try {
        await client.connect();
        console.log("Connected to Redis");
    } catch (err) {
        console.error(err);
    }
};

setTimeout(() => {
    connectToRedis();
}, 2000);

module.exports = client;