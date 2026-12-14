"use strict";
class Song {
    play() {
        console.log("กำลังเล่นเพลง...");
    }
}
class Podcast {
    play() {
        console.log("กำลังเล่นพอดแคสต์...");
    }
}
class Video {
    play() {
        console.log("กำลังเล่นวิดีโอ...");
    }
}
class MediaPlayer {
    playlist = [];
    add(item) {
        this.playlist.push(item);
    }
    playAll() {
        for (const item of this.playlist) {
            item.play();
        }
    }
}
const player = new MediaPlayer();
const song = new Song();
const podcast = new Podcast();
const video = new Video();
player.add(song);
player.add(podcast);
player.add(video);
player.playAll();
