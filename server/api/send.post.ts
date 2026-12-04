import { z } from "zod";
import { apiHandler } from "~~/server/utils/apiHandler";
import { dummySendResponse } from "~~/server/utils/dummyData";

const sendSchema = z.object({
    file: z.file(),
    to: z.email(),
    subject: z.string(),
    body: z.string(),
    file_name: z.string().optional(),
});

/**
 * Emails the exported Word report via the backend.
 */
export default apiHandler
    .withMethod("POST")
    .withBodyProvider(async (event) => {
        const inputFormData = await readFormData(event);
        const result = sendSchema.safeParse(
            Object.fromEntries(inputFormData.entries()),
        );

        if (!result.success) {
            throw createError({
                statusCode: 400,
                data: {
                    errorId: "invalid_send_input",
                    status: 400,
                    debugMessage: result.error.message,
                },
            });
        }

        const { file, to, subject, body, file_name } = result.data;
        const formData = new FormData();
        formData.append("file", file, "report.docx");
        formData.append("to_email", to);
        formData.append("subject", subject);
        formData.append("email_body", body);
        if (file_name) {
            formData.append("file_name", file_name);
        }
        return formData;
    })
    .withFetcher<typeof dummySendResponse>()
    .withDummyFetcher(dummySendResponse)
    .build("/send");
