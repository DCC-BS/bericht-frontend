import { z } from "zod";
import type { TranscriptionResponse } from "#shared/types/transcription_response";
import { apiHandler } from "~~/server/utils/apiHandler";
import { dummyTranscription } from "~~/server/utils/dummyData";

const sttSchema = z.object({
    file: z.file(),
});

/**
 * Forwards a recorded audio file to the backend for transcription.
 */
export default apiHandler
    .withMethod("POST")
    .withBodyProvider(async (event) => {
        const inputFormData = await readFormData(event);
        const result = sttSchema.safeParse(
            Object.fromEntries(inputFormData.entries()),
        );

        if (!result.success) {
            throw createError({
                statusCode: 400,
                data: {
                    errorId: "invalid_stt_input",
                    status: 400,
                    debugMessage: result.error.message,
                },
            });
        }

        const { file } = result.data;
        const formData = new FormData();
        formData.append("audio_file", file, file.name || "audio.webm");
        return formData;
    })
    .withFetcher<TranscriptionResponse>()
    .withDummyFetcher(dummyTranscription)
    .build("/stt");
