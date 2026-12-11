const express = require("express");
const app = express();

app.use(express.json());

const services = {
    users: 3001,
    restaurants: 3002,
    menu: 3003,
    cart: 3004,
    orders: 3005,
    payment: 3006,
    tracking: 3007,
    delivery: 3008
};

app.use("/api/:service", async (req, res) => {

    const port = services[req.params.service];

    if (!port) {
        return res.status(404).json({
            error: "Service not found"
        });
    }

    try {
        const options = {
            method: req.method,
            headers: {
                "Content-Type": "application/json"
            }
        };

        if (req.headers.authorization) {
            options.headers.authorization =
                req.headers.authorization;
        }

        if (!["GET", "HEAD"].includes(req.method)) {
            options.body = JSON.stringify(req.body);
        }

        const response = await fetch(
            `http://localhost:${port}${req.url}`,
            options
        );

        const data = await response.json();

        res.status(response.status).json(data);

    } catch (error) {
        res.status(503).json({
            error: "Service unavailable"
        });
    }
});

app.listen(3000, () => {
    console.log("API Gateway running on port 3000");
});