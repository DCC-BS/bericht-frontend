import type { TranscriptionResponse } from "#shared/types/transcription_response";

export class SpeechToTextService {
    static $injectKey = "SpeechToTextService";
    static $inject = [];

    public async transcribeAudio(audioBlob: Blob): Promise<string> {
        const formData = new FormData();
        formData.append("file", audioBlob);

        const response = (await $fetch("/api/stt", {
            body: formData,
            method: "POST",
            headers: apiHeaders(),
        })) as TranscriptionResponse;

        return response.text;
    }
}
