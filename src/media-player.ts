abstract class MediaPlayer {
  protected volume: number = 50
  protected isPlaying: boolean = false
  protected isMuted: boolean = false
  protected isPaused: boolean = false

  constructor(protected filePath: string, protected format: string) {}

  abstract play(): void
  abstract pause(): void
  abstract stop(): void
  mute() {
    this.isMuted = true
    console.log("Media is muted")
  }
  unmute() {
    this.isMuted = false
    console.log("Media is unmuted")
  }
  setVolume(volume: number): void {
    if (volume < 0 || volume > 100) {
      console.error("Volume must be between 0 and 100")
      return
    }
    this.volume = volume
    console.log(`Volume set to ${this.volume}`)
  }
}

class VideoPlayer extends MediaPlayer {
  constructor(filePath: string) {
    super(filePath, "video")
  }

  play(): void {
    this.isPlaying = true
    console.log(`Playing video from ${this.filePath}`)
  }

  pause(): void {
    this.isPaused = true
    console.log("Video is paused")
  }

  stop(): void {
    this.isPlaying = false
    this.isPaused = false
    console.log("Video playback stopped")
  }
}

class AudioPlayer extends MediaPlayer {
  constructor(filePath: string) {
    super(filePath, "audio")
  }

  play(): void {
    this.isPlaying = true
    console.log(`Playing audio from ${this.filePath}`)
  }

  pause(): void {
    this.isPaused = true
    console.log("Audio is paused")
  }

  stop(): void {
    this.isPlaying = false
    this.isPaused = false
    console.log("Audio playback stopped")
  }
}
