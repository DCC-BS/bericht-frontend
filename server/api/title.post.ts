import { z } from "zod";
import type { TitleResponse } from "#shared/types/title_response";
import { apiHandler } from "~~/server/utils/apiHandler";
import { dummyTitle } from "~~/server/utils/dummyData";

const titleSchema = z.object({
    text: z.string().trim().min(1),
});

/**
 * Generates a title for the text of a complaint.
 */
export default apiHandler
    .withMethod("POST")
    .withBodyProvider(async (event) => {
        const result = titleSchema.safeParse(await readBody(event));

        if (!result.success) {
            throw createError({
                statusCode: 400,
                data: {
                    errorId: "invalid_title_input",
                    status: 400,
                    debugMessage: result.error.message,
                },
            });
        }

        return result.data;
    })
    .withFetcher<TitleResponse>()
    .withDummyFetcher(dummyTitle)
    .build("/title");
