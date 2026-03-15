
const validationMiddleware = (schema)=>{
   
    return (req,res,next)=>{
            const {error}  = schema.validate(req.body);
                 if(error){
                    throw new Error("Validateion failed");
                 }

                 next();
            }
    }

module.exports = validationMiddleware;    


