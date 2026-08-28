const redis = require("redis");

///////////create a redis Client

const redisClient = redis.createClient({
  url: process.env.REDIS_URL,
});

redisClient.on("error", (err) => {
  console.error("Redis Error:", err);
});

///////////////connect redis

const connectRedis = async () => {
  await redisClient.connect();
  console.log("Redis connected");
};

module.exports = {
  redisClient,
  connectRedis,
};



