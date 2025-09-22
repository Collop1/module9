let express = require("express"); 
let router = express.Router(); 
let Controllers = require("../controllers");

// return all posts 
router.get('/', (req, res) => { 
  Controllers.postController.getPosts(res); 
}) 

// Adds a POST route to create a new user 
router.post('/create', (req, res) => { 
  Controllers.userController.createUser(req.body, res); 
})

module.exports = router;