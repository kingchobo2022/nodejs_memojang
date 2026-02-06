const express = require('express');
const mongoose = require('mongoose');

const app = express();

require('dotenv').config();

const dns = require('dns');
dns.setServers(["1.1.1.1", "8.8.8.8"]);


// 설정 (ejs, static files )
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

const dbURI = process.env.MONGODB_URI;

mongoose.connect(dbURI)
    .then(() => console.log("DB 연결 성공!"))
    .catch(err => console.log("DB 연결 에러: ", err));

app.get('/', (req, res) => {
    res.render('index');
});

app.listen(3000, () => {
    console.log(`서버가 http://localhost:3000 에서 실행 중입니다.`);
});