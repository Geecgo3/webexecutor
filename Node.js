const http = require("http");
const net = require("net");

http.createServer((req, res) => {
    let body = "";
    req.on("data", d => body += d);
    req.on("end", () => {
        const client = new net.Socket();
        client.connect(6969, "127.0.0.1", () => {
            const buf = Buffer.from(body, "utf8");
            const len = Buffer.alloc(4);
            len.writeUInt32BE(buf.length);
            client.write(len);
            client.write(buf);
            client.end();
        });
        res.end("ok");
    });
}).listen(3000);
