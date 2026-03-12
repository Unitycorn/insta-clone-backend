import Fastify from "fastify"
import { postsRoutes } from "./posts.routes"
import { Post } from "./posts.types"

describe("POST /posts", () => {
    it("should create a new post and return it with a 201 status code", async () => {
        const app = Fastify()
        const mockReels = [
            {
                id: 1,
                video_url:
                    "[http://example.com/video1.mp4](http://example.com/video1.mp4)",
                thumbnail_url:
                    "[http://example.com/thumb1.png](http://example.com/thumb1.png)",
                caption: "Reel 1",
                views: 100,
            },
            {
                id: 2,
                video_url:
                    "[http://example.com/video2.mp4](http://example.com/video2.mp4)",
                thumbnail_url:
                    "[http://example.com/thumb2.png](http://example.com/thumb2.png)",
                caption: "Reel 2",
                views: 200,
            },
        ]

        const newPostPayload = {
            img_url: "http://example.com/new-image.jpg",
            caption: "A brand new post from our test!",
        }

        const createdPost = { ...newPostPayload, id: 1 }

        app.decorate("transactions", {
            posts: {
                getById: jest.fn(),
                getAll: jest.fn(),
                create: jest.fn().mockReturnValue(createdPost),
            },
            reels: {
                getById: jest.fn(),
                getAll: jest.fn().mockReturnValue(mockReels),
                create: jest.fn(),
            },
            tagged: {
                create: jest.fn(),
                getAll: jest.fn(),
                getById: jest.fn(),
            },
        })

        app.register(postsRoutes)

        const response = await app.inject({
            method: "POST",
            url: "/posts",
            payload: newPostPayload,
        })

        expect(response.statusCode).toBe(201)
        expect(JSON.parse(response.payload)).toEqual(createdPost)
    })
})

describe("GET /posts", () => {
    it("should get all posts and return them with a 200 status code", async () => {
        const app = Fastify()

        const mockPosts = [
            {
                id: 1,
                img_url: "http://example.com/new-image.jpg",
                caption: "A brand new post from our test!",
                created_at: "11.03.2026",
            },
            {
                id: 2,
                img_url: "http://example.com/new-image2.jpg",
                caption: "A second post from our test!",
                created_at: "11.03.2026",
            },
        ]

        app.register(postsRoutes)

        app.decorate("transactions", {
            posts: {
                getById: jest.fn(),
                getAll: jest.fn().mockReturnValue(mockPosts),
                create: jest.fn(),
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

        const response = await app.inject({
            method: "GET",
            url: "/posts",
        })

        expect(response.statusCode).toBe(200)
        expect(JSON.parse(response.payload)).toEqual(mockPosts)
    })
})
