import { z } from "zod"

const createHighlightDtoSchema = z.object({
    cover_img_url: z.string().url(),
    title: z.string().nullable(),
})

const highlightSchema = z.object({
    id: z.number(),
    cover_img_url: z.string().url(),
    title: z.string().nullable(),
    created_at: z.string(),
})

const highlightsSchema = z.array(highlightSchema)

type CreateHighlightDto = z.infer<typeof createHighlightDtoSchema>
type Highlight = z.infer<typeof highlightSchema>

export { highlightSchema, highlightsSchema, CreateHighlightDto, Highlight }
