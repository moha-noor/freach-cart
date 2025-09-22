import * as zod from "zod"

export const schema = zod.object({
 
  email: zod.email("invalid email address"),
  password: zod.string().nonempty("password is required").min(6,"password must be at least 6 characters").max(20,"password must be at most 20 characters").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character"),
  
})


export type LoginType = zod.infer<typeof schema>;