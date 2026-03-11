import type { FastifyInstance, FastifyPluginAsync } from "fastify"
import { reelsService } from "./reels.service"
import { CreateReelDto } from "./reels.types"

const reelsRoutes: FastifyPluginAsync = async (fastify: FastifyInstance) => {
    const service = reelsService(fastify)

    ;(fastify.post<{ Body: CreateReelDto }>(
        "/reels",
        async (request, reply) => {
            const newReel = await service.create(request.body)

            // Return a 200 Created status code with the new reel object
            return reply.code(200).send(newReel)
        }
    ),
        fastify.get("/reels/grid", async (request, reply) => {
            const reels = await service.getAll()

            return reply.code(200).send(reels)
        }))
}

export { reelsRoutes }
