import {z} from 'zod';

const validationSchema = z.object({
    name : z.string(),
    email : z.email({message : 'Invalid email format'}),
    channel : z.string()
})

export default validationSchema;