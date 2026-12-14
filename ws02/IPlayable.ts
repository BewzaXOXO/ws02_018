interface IPlayable {
    play(): void;
}

class Song implements IPlayable {
    play(): void {
        console.log("กำลังเล่นเพลง...");
    }
}

class Podcast implements IPlayable {
    play(): void {
        console.log("กำลังเล่นพอดแคสต์...");
    }
}

class Video implements IPlayable {
    play(): void {
        console.log("กำลังเล่นวิดีโอ...");
    }
}

class MediaPlayer {
    private playlist: IPlayable[] = [];

    add(item: IPlayable): void {
        this.playlist.push(item);
    }

    playAll(): void {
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