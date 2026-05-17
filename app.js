const db = require('db');

function login(username) {
    db.query("SELECT * FROM users WHERE username = " + username);
}
