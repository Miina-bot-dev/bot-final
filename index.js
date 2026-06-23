const https = require("https");
const TOKEN = process.env.BOT_TOKEN;

if (!TOKEN) {
  console.log("No Token found");
  process.exit(1);
}

const BASE_URL = "https://api.telegram.org/bot" + TOKEN;

function apiRequest(method, data) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(data || {});
    const url = new URL(BASE_URL + "/" + method);
    const options = {
      hostname: url.hostname,
      path: url.pathname,
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Content-Length": Buffer.byteLength(postData)
      }
    };
    const req = https.request(options, (res) => {
      let body = "";
      res.on("data", (chunk) => body += chunk);
      res.on("end", () => resolve(JSON.parse(body)));
    });
    req.on("error", (err) => reject(err));
    req.write(postData);
    req.end();
  });
}

async function start() {
  console.log("Bot is starting...");
  try {
    const res = await apiRequest("getMe");
    console.log("Bot Name:", res.result.first_name);
  } catch (e) {
    console.log("Error:", e.message);
  }
}

start();
