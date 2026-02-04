const express = require('express');

const app = express();

// 설정 (ejs, static files )
app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    res.render('index');
});

app.listen(3000, () => {
    console.log(`서버가 http://localhost:3000 에서 실행 중입니다.`);
});