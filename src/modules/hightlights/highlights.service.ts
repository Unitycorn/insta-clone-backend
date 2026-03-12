import type { FastifyInstance } from "fastify"
import { CreateHighlightDto } from "./highlights.types"

const highlightService = (fastify: FastifyInstance) => {
    return {
        create: async (highlightData: CreateHighlightDto) => {
            fastify.log.info(`Creating a new highlight`)
            // This will use the MOCK `transactions` in our test,
            // and the REAL `transactions` in our live application.
            const highlight =
                fastify.transactions.highlight.create(highlightData)
            return highlight
        },
        getAll: async () => {
            fastify.log.info(`Getting all highlights`)
            const highlights = fastify.transactions.highlight.getAll()

            return highlights
        },
        getById: async (id: number) => {
            fastify.log.info(`Getting highlight by id ${id}`)
            const highlight = fastify.transactions.highlight.getById(id)
            return highlight
        },
    }
}

export { highlightService }
