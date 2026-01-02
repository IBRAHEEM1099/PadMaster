import  rateLimit  from "../config/ratelimit.mjs";



const rater = async (req,res,next)=>{
try {
    const {success} = await rateLimit.limit("My-secret");
    if(!success){
        return res.status(429).json({message:"Too many requests...."})
    }
    next();
} catch(error) {
    console.log(error);
    return res.status(500).json({message:"Internal server error"})
    next();
}

}

export default rater;