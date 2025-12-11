// index.js
const express = require('express');
const cors = require('cors');
const app = express();
const mysql = require('mysql2');
require('dotenv').config();

app.use(cors());
app.use(express.json());   // ⭐ 一定要加！

const connection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

connection.connect();

// 取得所有任務
app.get('/', (req, res) => {
    const sql = 'SELECT * FROM needtodolist';
    connection.query(sql, (error, results) => {
        if (error) return res.status(500).json({ error });
        res.json(results); // ⭐ 要回傳
    });
});

// 新增任務
app.post('/', (req, res) => {
    const { mission, deadline, isDone } = req.body;

    const sql = 'INSERT INTO needtodolist (mission, deadline, isDone) VALUES (?, ?, ?)';
    connection.query(sql, [mission, deadline, isDone], (error, result) => {
        if (error) return res.status(500).json({ error });

        // ⭐ 回傳前端新增後的資料
        res.json({
            id: result.insertId,
            mission,
            deadline,
            isDone
        });
    });
});

// 更新任務完成狀態
app.put('/done/:id', (req, res) => {
    const { id } = req.params;
    const { isDone } = req.body;

    const sql = 'UPDATE needtodolist SET isDone = ? WHERE id = ?';
    connection.query(sql, [isDone, id], (error) => {
        if (error) return res.status(500).json({ error });

        res.json({ id, isDone });
    });
});

// 刪除任務
app.delete('/delete/:id', (req, res)=>{
    const { id } = req.params;
    
    const sql = 'DELETE FROM needtodolist WHERE id = ?';
     connection.query(sql, [id], (error) => {
        if (error) return res.status(500).json({ error });

        res.json({ success: true, id });
    });
})

// ⭐ 讓 Node server 啟動
app.listen(3001, () => {
    console.log("Server is running on port 3001");
});
