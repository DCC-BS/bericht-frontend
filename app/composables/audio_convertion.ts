import { FFmpeg, type LogEvent } from "@ffmpeg/ffmpeg";
import { fetchFile } from "@ffmpeg/util";

export function useAudioConvertion() {
    const ffmpeg = new FFmpeg();

    ffmpeg.on("log", ({ message: msg }: LogEvent) => {
        console.log(msg);
    });

    const loadPromise = ffmpeg.load();

    async function convertWebmToMp3(
        webmBlob: Blob,
        fileName: string,
    ): Promise<Blob> {
        await loadPromise;

        const webmFileName = `${fileName}.webm`;
        const mp3FileName = `${fileName}.mp3`;

        await ffmpeg.writeFile(webmFileName, await fetchFile(webmBlob));
        await ffmpeg.exec(["-i", webmFileName, mp3FileName]);
        const data = await ffmpeg.readFile(mp3FileName);

        // Copy into an ArrayBuffer-backed view; ffmpeg may return a SharedArrayBuffer view.
        const bytes = typeof data === "string" ? data : new Uint8Array(data);
        return new Blob([bytes], { type: "audio/mp3" });
    }

    return {
        convertWebmToMp3,
    };
}
