// Short stickman explainer videos, self-hosted from public/videos.
// Native player, metadata preload only so pages stay fast, captions are
// burned into the video, and the full transcript sits under the player
// so the content is readable and indexable without sound.

type Props = {
  heading: string;
  src: string;
  poster: string;
  label: string;
  durationText: string;
  transcript: string;
};

export default function ExplainerVideo({
  heading,
  src,
  poster,
  label,
  durationText,
  transcript,
}: Props) {
  return (
    <section className="video-block" aria-label={label}>
      <h2 className="s">{heading}</h2>
      <figure className="video-embed">
        <video
          controls
          preload="metadata"
          playsInline
          poster={poster}
          width={720}
          height={1280}
          aria-label={label}
        >
          <source src={src} type="video/mp4" />
          Your browser cannot play this video.{" "}
          <a href={src}>Download the video file</a> or read the transcript
          below.
        </video>
        <figcaption className="hint">
          {durationText}. Captions are on screen, so it works with the sound
          off.
        </figcaption>
      </figure>
      <details className="video-transcript">
        <summary>Read the video transcript</summary>
        <p>{transcript}</p>
      </details>
    </section>
  );
}
