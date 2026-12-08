import {notFound} from 'next/navigation';import {products} from '@/lib/products';import ProductDetail from './product-detail';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function ProductPage({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const product=products.find(x=>x.slug===slug);if(!product)return notFound();return <ProductDetail product={product}/>}
