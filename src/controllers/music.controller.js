const musicmodel = require("../models/music.model");
const {uploadfile} = require("../services/storage.service")
const jwt = require("jsonwebtoken")
const albumModel = require("../models/album.model");

async function createmusic(req,res){
const {title} = req.body 
const file = req.file


const result = await uploadfile(file.buffer.toString('base64'))

const music = await musicmodel.create({
    uri : result.url,
    title,
    artist : req.user.id,
})

res.status(201).json({
    message : "music created successfully",
    music:{
        id : music._id,
        uri: music.uri,
        title : music.title,
        artist : music.artist,
    }
})

}


async function createAlbum(req, res) {

    console.log("Album API called");


    const { title, musics } = req.body;

    const album = await albumModel.create({
        title,
        musics,
        artist: [req.user.id]
    });

    return res.status(201).json({
        message: "Album created successfully",
        album :{
            id : album._id,
            title : album.title,
            artist : req.user.id,
            musics : album.musics,
        }
    });
}


async function getAllMusics(req, res) {
    const musics = await musicmodel
    .find()
    .limit(2)
    .populate("artist","username email")

    return res.status(200).json({
        message: "musics fetched successfully",
        musics: musics
    });
}


async function getAllAlbums(req, res) {
    const Allalbums = await albumModel.find()
        .populate("artist", "username email");

    return res.status(200).json({
        message: "albums fetched successfully",
        albums: Allalbums
    });
}



module.exports = {createmusic,createAlbum,getAllMusics,getAllAlbums}



//if the token is not right then catch block will run