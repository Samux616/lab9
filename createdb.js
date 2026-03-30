const sqlite3 = require(`sqlite3`).verbose();
const db = new sqlite3.Database(__dirname + "/test.db");

db.serialize(() => {
    db.run(`CREATE TABLE utenti (
        id INTEGER PRIMARY KEY,
        email TEXT NOT NULL,
        password TEXT NOT NULL)`);

    db.run(`INSERT INTO utenti VALUES(1, "a@b.com","1234")`);
    db.run(`INSERT INTO utenti VALUES(2, "c@d.com","1234")`);
});