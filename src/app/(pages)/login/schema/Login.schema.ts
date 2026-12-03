import * as zod from "zod";


export const loginSchema = zod.object({
    email: zod.string().nonempty('Email is required').email(),
    password: zod.string().nonempty().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/),
})

export type loginSchemaType = zod.infer<typeof loginSchema>
