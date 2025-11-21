// require('dotenv').config();

// const express = require('express');
// const cors = require('cors');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');
// const authenticateToken = require('./middleware/authMiddleware');
// const db = require("./database")

// const app = express();
// app.use(cors());
// app.use(express.json()); // untuk JSON body

// const PORT = process.env.PORT || 3300;
// const JWT_SECRET = process.env.JWT_SECRET || "rahasia_super_aman";


// Middleware
// app.use(express.urlencoded({ extended: true })); // untuk form-urlencoded

// // ======================
// // STATUS SERVICE
// // ======================
// app.get('/status', (req, res) => {
//   res.json({ ok: true, service: 'film-api' });
// });

// // ======================
// // CRUD MOVIES
// // ======================
// app.get('/movies', (req, res) => {
//   const sql = "SELECT * FROM movies ORDER BY id ASC";
//   db.all(sql, [], (err, rows) => {
//     if (err) return res.status(500).json({ error: err.message });
//     res.json(rows);
//   });
// });

// app.get('/movies/:id', (req, res) => {
//   const sql = "SELECT * FROM movies WHERE id = ?";
//   db.get(sql, [req.params.id], (err, row) => {
//     if (err) return res.status(500).json({ error: err.message });
//     if (!row) return res.status(404).json({ error: 'Film tidak ditemukan' });
//     res.json(row);
//   });
// });

// app.post("/movies", authenticateToken, (req, res) => {
//   const { title, director, year } = req.body;
//   if (!title || !director || !year) {
//     return res.status(400).json({ error: 'title, director, year wajib diisi' });
//   }
//   const sql = 'INSERT INTO movies (title, director, year, user_id) VALUES (?,?,?,?)';
//   db.run(sql, [title, director, year, req.user.id], function(err) {
//     if (err) return res.status(500).json({ error: err.message });
//     res.status(201).json({ id: this.lastID, title, director, year });
//   });
// });

// app.put("/movies/:id", authenticateToken, (req, res) => {
//   const { title, director, year } = req.body;
//   const { id } = req.params;
//   if (!title || !director || !year) {
//     return res.status(400).json({ error: 'title, director, year wajib diisi' });
//   }
//   const sql = 'UPDATE movies SET title=?, director=?, year=? WHERE id=? AND user_id=?';
//   db.run(sql, [title, director, year, id, req.user.id], function(err) {
//     if (err) return res.status(500).json({ error: err.message });
//     if (this.changes === 0) return res.status(404).json({ error: 'Film tidak ditemukan atau bukan milik Anda.' });
//     res.json({ message: 'Film berhasil diperbarui' });
//   });
// });

// app.delete("/movies/:id", authenticateToken, (req, res) => {
//   const { id } = req.params;
//   const sql = 'DELETE FROM movies WHERE id=? AND user_id=?';
//   db.run(sql, [id, req.user.id], function(err) {
//     if (err) return res.status(500).json({ error: err.message });
//     if (this.changes === 0) return res.status(404).json({ error: 'Film tidak ditemukan atau bukan milik Anda.' });
//     res.json({ message: 'Film berhasil dihapus' });
//   });
// });

require('dotenv').config();
 constexpress=require('express');
 constcors=require('cors');
 constdb =require('./db.js');//Menggunakanmodulpgbaru
 constbcrypt=require('bcryptjs');
 constjwt=require('jsonwebtoken');
 const{authenticateToken,authorizeRole}= require('./middleware/auth.js');
 
 constapp=express();
 constPORT=process.env.PORT||3300;
  constJWT_SECRET=process.env.JWT_SECRET;
 
 //===MIDDLEWARE===
 app.use(cors());
 app.use(express.json());
 
 //===ROUTES===
 app.get('/status',(req,res)=>{
 res.json({ok:true,service:'film-api'});
});
 
 //===AUTHROUTES(Refactoredforpg)===
 app.post('/auth/register',async(req,res,next) =>{
 const{username,password}=req.body;
 if(!username||!password||password.length <6){
 returnres.status(400).json({error:'User name dan password (min6char) harus diisi'});
 }
 try {
 constsalt=awaitbcrypt.genSalt(10);
 consthashedPassword=awaitbcrypt.hash(password,salt);
 constsql='INSERTINTOusers(username, password,role) VALUES($1,$2,$3)RETURNING id,username';
 constresult=awaitdb.query(sql,[username.toLowerCase(),
hashedPassword,'user']);
 res.status(201).json(result.rows[0]);
 }catch(err){
 if(err.code==='23505'){//Kodeerror unikPostgreSQL
 returnres.status(409).json({error: 'Usernamesudah digunakan'});
  }
next(err);
 }
 });

app.use((err,req,res,next)=>{
 console.error('[SERVERERROR]',err.stack);
 res.status(500).json({error:'Terjadikesalahanpadaserver'});
 });
 app.listen(PORT,'0.0.0.0',()=>{
 console.log('Server aktif di http://localhost:${PORT}');
 });
 