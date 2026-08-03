import clientPromise from "@/lib/mongodb"
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function Page({params}) {
    const  handle = (await params).handle
    const client = await clientPromise
    const db = client.db("Bittree");
    const collection = db.collection("links")
    const item = await collection.findOne({handle})
    console.log(item);
    // if(!item){
    //     notFound();
    // }
//     const item2 = {
//   "_id": {
//     "$oid": "6a67bed7a69cd0ce3e2385d8"
//   },
//   "handle": "Kai",
//   "pic": "https://scontent.cdninstagram.com/v/t51.82787-19/696470387_18097175204107427_3626785025705414742_n.jpg?stp=dst-jpg_s150x150_tt6&_nc_cat=106&ccb=7-5&_nc_sid=f7ccc5&efg=eyJ2ZW5jb2RlX3RhZyI6InByb2ZpbGVfcGljLnd3dy4xMDgwLkMzIn0%3D&_nc_ohc=tcHlAMEQv5UQ7kNvwHEvrIx&_nc_oc=AdoJl6z48pvZrW23NTWocfLR4QwHSyyy_I5a49kpSs-oOS2RnWePt4mX-z9ElBdxrrF6BexR34KLRBaLMEMrP7Em&_nc_zt=24&_nc_ht=scontent.cdninstagram.com&_nc_gid=oMSg5xbn4o_P86vUx6_Q8Q&_nc_ss=7b6a8&oh=00_AQCtHyzqfPTAdbm7VgoqarmIAoIEIDHRPpWAsj6Iem2ekw&oe=6A6D8EEF",
//   "links": [
//     {
//       "text": "instagram",
//       "url": "https://share.google/Q51d8GRqVJWsRpdjC"
//     }
//   ]
// }
  return <div className="flex justify-center items-center min-h-screen min-w-screen "
   style={{
    backgroundImage: "url('/bg2.jpg')",
  }}>
   {item && <div className="flex flex-col gap-6 h-[80vh] w-[60vh] rounded-3xl mx-auto bg-white">
        <div className="flex flex-col items-center w-full gap-2 pt-5">
<img className='w-24 h-24 rounded-full' src={item.pic} alt="" />
<h1 className="text-3xl text-[#18181B] font-bold">{item.handle}</h1>
        </div>
        <div className="flex flex-col items-center w-full gap-2 ">
            {
                item.links.map((item,index)=>{
                    return(
                      <Link href={item.url} target="_blank"  className="flex w-11/12 justify-center rounded-2xl py-4 bg-[#F5F1E8]" key={index}>
                            <p className='font-bold text-xl '>{item.text}</p>
                        </Link>
                    )
                })
            }
        </div>

    </div>}
  </div>
}