import Fastify from "fastify"
import { highlightsRoutes } from "./highlights.routes"

describe("/highlights", () => {
    const app = Fastify()

    app.register(highlightsRoutes)

    app.decorate("transactions", {
        posts: {
            create: jest.fn(),
            getAll: jest.fn(),
            getById: jest.fn(),
        },
        reels: {
            getById: jest.fn(),
            getAll: jest.fn(),
            create: jest.fn(),
        },
        tagged: {
            create: jest.fn(),
            getAll: jest.fn(),
            getById: jest.fn(),
        },
        highlight: {
            create: jest.fn(),
            getAll: jest.fn(),
            getById: jest.fn(),
        },
    })

    it("should return a list highlighs with a 200 status code", async () => {
        const response = await app.inject({
            method: "GET",
            url: "/highlights/:id",
        })

        expect(response.statusCode).toBe(200)
    })
    it("should return an highlight with a 200 status code by an given id", async () => {
        const response = await app.inject({
            method: "GET",
            url: "/highlights",
        })
        expect(response.statusCode).toBe(200)
    })
})
