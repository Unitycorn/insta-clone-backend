import Fastify from "fastify"
import { taggedRoutes } from "./tagged.routes"

describe("GET /tagged", () => {
    it("should return a list of of tagged posts with a 200 status code", async () => {
        const app = Fastify()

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
        })

        //dont forget this again!
        app.register(taggedRoutes)

        const response = await app.inject({
            method: "GET",
            url: "/tagged",
        })

        expect(response.statusCode).toBe(200)
    })
})
