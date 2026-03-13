import type { FastifyInstance, FastifyPluginAsync } from "fastify"
import { taggedService } from "./tagged.service"
import { CreateTaggedDto } from "./tagged.types"

const taggedRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
    const service = taggedService(fastify)

    fastify.post<{ Body: CreateTaggedDto }>(
        "/tagged",
        async (request, reply) => {
            const newPost = await service.create(request.body)

            // Return a 201 Created status code with the new post object
            return reply.code(200).send(newPost)
        }
    )

    fastify.get("/tagged/grid", async (request, reply) => {
        const allTaggedPosts = await service.getAll()

        return reply.code(200).send(allTaggedPosts)
    })
}

export { taggedRoutes }
