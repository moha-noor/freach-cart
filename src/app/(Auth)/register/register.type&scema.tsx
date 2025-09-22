import * as zod from "zod"

export const schema = zod.object({
  name:zod.string().nonempty("name is required").min(3,"name must be at least 3 characters").max(10,"name must be at most 20 characters"),
  email: zod.email("invalid email address"),
  password: zod.string().nonempty("password is required").min(6,"password must be at least 6 characters").max(20,"password must be at most 20 characters").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character"),
  rePassword: zod.string().nonempty("rePassword is required").min(6,"rePassword must be at least 6 characters").max(20,"rePassword must be at most 20 characters").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character"),
  phone: zod.string().nonempty("phone is required").regex(/^01[0125][0-9]{8}$/,"invalid phone number"),
}).refine(function(object){
  return object.password === object.rePassword
}, {message:"passwords do not match",
path:["rePassword"]});


export type RegisterType = zod.infer<typeof schema>;