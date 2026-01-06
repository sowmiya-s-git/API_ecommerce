import redis from 'redis';

//Create redis client
const redisClient = redis.createClient({
    url: process.env.REDIS_URL
});

//Handle connection events
redisClient.on('error', (err) => console.error('Redis Client Error', err));
redisClient.on('connect', () => console.log('Connected to Redis Successfully!'));

//Connect to the server
(async () => {
    await redisClient.connect();
})();

module.exports = redisClient;