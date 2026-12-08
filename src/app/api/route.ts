import {NextResponse} from 'next/server';
import {z} from 'zod';
const schema=z.object({
 customerName:z.string().trim().min(2).max(100),
 phone:z.string().trim().regex(/^[6-9]\\d{9}$/,'Enter a valid 10-digit Indian mobile number'),
 paymentMethod:z.enum(['PREPAID','PARTIAL_COD']),
 items:z.array(z.object({variantId:z.string().min(1),quantity:z.number().int().min(1).max(10)})).min(1),
 address:z.object({pincode:z.string().regex(/^\\d{6}$/),city:z.string().min(2),state:z.string().min(2),line1:z.string().min(5),landmark:z.string().optional()})
});
export async function POST(req:Request){
 let body:unknown;try{body=await req.json()}catch{return NextResponse.json({error:'Invalid JSON request.'},{status:400})}
 const parsed=schema.safeParse(body);
 if(!parsed.success)return NextResponse.json({error:'Please check the order details.',details:parsed.error.flatten()},{status:400});
 // Deliberately fail closed: no order is accepted until database, inventory checks,
 // payment gateway verification and shipping configuration are available.
 if(!process.env.DATABASE_URL)return NextResponse.json({error:'Checkout is in preview mode. Order placement is not enabled yet.'},{status:503});
 return NextResponse.json({error:'Order processing is not configured. No order or payment has been created.'},{status:503});
}
