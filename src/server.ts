import Fastify from "fastify"
import { databasePlugin } from "./core/database/database.plugin"
import { postsRoutes } from "./modules/posts/posts.routes"
import { reelsRoutes } from "./modules/reels/reels.routes"
import { taggedRoutes } from "./modules/tagged/tagged.routes"
import { highlightsRoutes } from "./modules/hightlights/highlights.routes"
import multipart from "@fastify/multipart"
import path from "path"
import fs from "fs/promises"
import { randomUUID } from "crypto"
import fastifyStatic from "@fastify/static"

const fastify = Fastify({
    logger: true,
})

fastify.register(fastifyStatic, {
    root: path.join(process.cwd(), "public/uploads"),
    prefix: "/uploads/",
})

// Register multipart plugin
fastify.register(multipart)

// Register our database plugin
fastify.register(databasePlugin)
// Register our new posts routes
fastify.register(postsRoutes)
// Register the reels routes
fastify.register(reelsRoutes)
// register the tagged routes
fastify.register(taggedRoutes)
// register highlights
fastify.register(highlightsRoutes)

// Declare a default route
fastify.get("/", function (request, reply) {
    reply.send({ hello: "world" })
})

const port = 3000

fastify.listen({ port }, function (err, address) {
    if (err) {
        fastify.log.error(err)
        process.exit(1)
    }
})
