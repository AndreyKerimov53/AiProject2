var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Plush Pepe */
router.get('/plush_pepe', function(req, res, next) {
  res.send("<h1>Страница Plush Pepe</h1>")
});

/* Страница Heart Locket */
router.get('/heart_locket', function(req, res, next) {
  res.send("<h1>Страница Heart Locket</h1>")
});

/* Страница Durov's Cap */
router.get('/durovs_cap', function(req, res, next) {
  res.send("<h1>Страница Durov's Cap</h1>")
});

/* Страница Precious Peach */
router.get('/precious_peach', function(req, res, next) {
  res.send("<h1>Страница Precious Peach</h1>")
});

/* Страница Loot Bag */
router.get('/loot_bag', function(req, res, next) {
  res.send("<h1>Страница Loot Bag</h1>")
});

module.exports = router;