import type { TitleResponse } from "#shared/types/title_response";
import type { TranscriptionResponse } from "#shared/types/transcription_response";

/** Response of the speech-to-text endpoint in dummy mode. */
export const dummyTranscription: TranscriptionResponse = {
    text: "Die Strassenlampe an der Ecke Rheingasse ist seit einer Woche defekt.",
};

/** Response of the title endpoint in dummy mode. */
export const dummyTitle: TitleResponse = {
    title: "Defekte Strassenlampe",
};

/** Response of the send endpoint in dummy mode. */
export const dummySendResponse = {
    message: "Email sent successfully (dummy)",
};
