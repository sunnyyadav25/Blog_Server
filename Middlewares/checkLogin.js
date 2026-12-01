
const jwt = require("jsonwebtoken");

function checkLogin(req, res, next) {
    try {
        let header = req.headers.authorization;

        if (!header) {
            return res.status(401).send("No header provided");
        }

        let token = header.split(" ")[1];

        if (!token) {
            return res.status(401).send("Token not provided");
        }

        let decoded = jwt.verify(token, "PrivateKey");

        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).send("Invalid or expired token");
    }
}

module.exports = checkLogin;
