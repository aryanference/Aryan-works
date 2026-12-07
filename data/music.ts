export type MusicPlatform = "youtube" | "spotify";

export interface Track {
  title: string;
  artist?: string;
  /** Optional preview mp3 for the custom track-list mode. */
  previewUrl?: string;
  url?: string;
}

/**
 * "On Rotation" music widget.
 *
 * Keeps the "Building" playlist (PLbmltpj78-3s) as the Open link, while
 * starting the inline embed on an embeddable track (hmdzniMJOZs) since
 * track 1 in the playlist restricts third-party embedding.
 */
export const MUSIC = {
  title: "On Rotation",
  playlistName: "Building",
  curator: "Aryan Gahlot",
  platform: "youtube" as MusicPlatform,
  playlistUrl: "https://www.youtube.com/playlist?list=PLbmltpj78-3s",
  embedVideoId: "hmdzniMJOZs",
  cover: "",
  tracks: [] as Track[],
};

export function youtubePlaylistId(url: string): string | null {
  const m = url.match(/[?&]list=([A-Za-z0-9_-]+)/);
  return m ? m[1] : null;
}

export function spotifyPlaylistId(url: string): string | null {
  const m = url.match(/playlist\/([A-Za-z0-9]+)/);
  return m ? m[1] : null;
}
