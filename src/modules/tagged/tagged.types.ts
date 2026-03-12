import { z } from "zod"

const createTaggedDtoSchema = z.object({
    img_url: z.string().url(),
    caption: z.string().nullable(),
    tagged_by: z.string(),
})

const taggedPostSchema = z.object({
    id: z.number(),
    img_url: z.string().url(),
    caption: z.string().nullable(),
    created_at: z.string(),
    tagged_by: z.string(),
})

const taggedPostsSchema = z.array(taggedPostSchema)

type CreateTaggedDto = z.infer<typeof createTaggedDtoSchema>
type Tagged = z.infer<typeof taggedPostSchema>

export { taggedPostSchema, taggedPostsSchema, CreateTaggedDto, Tagged }
