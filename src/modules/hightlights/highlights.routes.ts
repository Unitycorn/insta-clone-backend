import type { FastifyInstance, FastifyPluginAsync } from "fastify"
import { highlightService } from "./highlights.service"
import { CreateHighlightDto } from "./highlights.types"
import { request } from "node:http"

const highlightsRoutes: FastifyPluginAsync = async (
    fastify: FastifyInstance
) => {
    const service = highlightService(fastify)

    fastify.post<{ Body: CreateHighlightDto }>(
        "/highlights",
        async (request, reply) => {
            const newHighlight = await service.create(request.body)

            // Return a 201 Created status code with the new post object
            return reply.code(201).send(newHighlight)
        }
    )

    fastify.get("/highlights", async (request, reply) => {
        const allHighlights = await service.getAll()

        return reply.code(200).send(allHighlights)
    })

    fastify.get<{ Params: { id: string } }>(
        "/highlights/:id",
        async (request, reply) => {
            const { id } = request.params

            const highlight = await service.getById(Number(id))

            return reply.code(200).send(highlight)
        }
    )
}

export { highlightsRoutes }
