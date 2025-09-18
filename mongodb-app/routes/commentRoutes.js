let express = require("express"); 
let router = express.Router(); 
let Controllers = require("../controllers");

// return all comments
router.get('/', (req, res) => {
  Controllers.commentController.getComments(res);
})

// Adds a POST route to create a new comment
router.post('/create', (req, res) => {
  Controllers.commentController.createComment(req.body, res);
})

module.exports = router;