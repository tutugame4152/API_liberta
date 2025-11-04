import mysql from 'mysql2/promise';

const pool = mysql.createPool({
    host: 'localhost',
    user: 'liberta2B',
    password: 'biscoitos321:)',
    database: 'libertadores2b'
})

export default pool;