import Link from 'next/link';import {notFound} from 'next/navigation';
const data:Record<string,{title:string;desc:string;items:string[]}>={
 profile:{title:'My Profile',desc:'Your personal details and preferences.',items:['Sign in or create an account','Manage your name and mobile number','Update your email address']},
 orders:{title:'My Orders',desc:'Your order history will appear here after sign-in.',items:['Recent orders','Order details','Invoices and receipts']},
 track:{title:'Track Order',desc:'Track your HIMAYA order with your order number and mobile number.',items:['Enter order ID','Verify mobile number','View delivery status']},
 addresses:{title:'My Addresses',desc:'Save delivery addresses for a faster checkout.',items:['Home address','Office address','Add a new address']},
 wishlist:{title:'Wishlist',desc:'Your saved favourites in one place.',items:['Saved products','Move an item to your bag']},
 reviews:{title:'My Reviews',desc:'Reviews you have submitted for purchased products.',items:['Pending reviews','Published reviews']},
 rewards:{title:'Rewards & Coins',desc:'Earn shopping coins when you place eligible orders.',items:['Earn coins on purchases','View coin activity','Redeem coins at checkout']},
 notifications:{title:'Notifications',desc:'Updates about orders, offers and your account.',items:['Order updates','Product announcements','Offer preferences']}
};
export default async function AccountSection({params}:{params:Promise<{section:string}>}){const {section}=await params;const d=data[section];if(!d)return notFound();return <main className="page"><div className="breadcrumbs"><Link href="/">Home</Link><span>›</span><Link href="/account">Profile</Link><span>›</span>{d.title}</div><section className="panel account-panel"><span className="eyebrow">Your HIMAYA account</span><h1 className="page-title">{d.title}</h1><p className="muted">{d.desc}</p><div className="details-list">{d.items.map(x=><section key={x}>{x}<span style={{float:'right',color:'var(--gold)'}}>→</span></section>)}</div><p className="tiny muted">Account sign-in and live account data will be connected in the backend integration phase.</p><Link className="button-secondary" href="/account">Back to profile</Link></section></main>}
