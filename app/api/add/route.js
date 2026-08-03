import clientPromise from '@/lib/mongodb'


export async function POST(request){
    const body = await request.json()
     body.handle = body.handle.trim().toLowerCase();
    const client = await clientPromise
    const db = client.db("Bittree");
    const collection = db.collection("links")
     const doc = await collection.findOne({
    handle: body.handle,
  });
    if(doc){
        return Response.json({success:false, error:true, message:`handle already exists`})
    }
    await collection.insertOne(body)
    
    
    return Response.json({success:true, error:false, message:`Bittree created successfully`})
}
