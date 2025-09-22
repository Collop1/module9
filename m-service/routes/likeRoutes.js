let express = require("express"); 
let router = express.Router(); 
let Controllers = require("../controllers");

// return all likes
router.get('/', (req, res) => {
  Controllers.likeController.getLikes(res);
})

// Adds a POST route to create a new like
router.post('/create', (req, res) => {
  Controllers.likeController.createLike(req.body, res);
})

module.exports = router;