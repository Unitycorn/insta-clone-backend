import type { FastifyInstance } from "fastify"
import { CreateTaggedDto } from "./tagged.types"

const taggedService = (fastify: FastifyInstance) => {
    return {
        create: async (taggedData: CreateTaggedDto) => {
            fastify.log.info(`Creating a new tagged post`)
            // This will use the MOCK `transactions` in our test,
            // and the REAL `transactions` in our live application.
            const reel = fastify.transactions.tagged.create(taggedData)
            return reel
        },
        getAll: async () => {
            fastify.log.info(`Getting all tagged posts`)
            const reels = fastify.transactions.tagged.getAll()

            return reels
        },
    }
}

export { taggedService }
