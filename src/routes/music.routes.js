const express = require("express")
const musicController = require('../controllers/music.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const multer = require('multer');


console.log("authArtist:", typeof authMiddleware.authArtist);
console.log("createmusic:", typeof musicController.createmusic);
console.log("createAlbum:", typeof musicController.createAlbum);
console.log("getAllMusics:", typeof musicController.getAllMusics);



const upload = multer({
    storage : multer.memoryStorage()
})


const router = express.Router();


router.post("/upload",authMiddleware.authArtist,upload.single("music"),musicController.createmusic)

router.post("/album",authMiddleware.authArtist,musicController.createAlbum)

router.get("/",authMiddleware.authUser,musicController.getAllMusics)


router.get("/Allalbums",authMiddleware.authUser,musicController.getAllAlbums)




module.exports = router; 