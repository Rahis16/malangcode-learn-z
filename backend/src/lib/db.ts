import {prisma} from '../lib/prisma';

export const connectDb = async () =>{
    try{
        console.log("connecting the supabase db using prisma!")
        await prisma.$connect();
        console.log("connected db successfully !");
    }catch(err){
        console.error("Error while connecting db: ", err);
    }
}