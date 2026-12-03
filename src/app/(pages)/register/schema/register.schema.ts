import * as zod from "zod";


export const registerSchema = zod.object({
    name: zod.string().nonempty('Name is required').min(2),
    email: zod.string().nonempty('Email is required').email(),
    password: zod.string().nonempty().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s])\S{8,}$/),
    rePassword: zod.string().nonempty(),
    phone: zod.string().nonempty().regex(/^(?:01[0125]\d{8}|(?:\+20|0020)1[0125]\d{8})$/, "Enter a valid Egyptian mobile number")

}).refine((data)=>data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"]
});

export type registerSchemaType = zod.infer<typeof registerSchema>
