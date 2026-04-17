const { Pool } = require("pg")

const pool = new Pool({
    host: "localhost",
    user: "postgres",
    password: "Ahihonsou2808",
    port: 5432,
    database: "social_media"
})


module.exports = pool