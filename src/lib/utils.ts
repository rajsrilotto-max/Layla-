export const money=(n:number)=>new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(n);
export const discount=(price:number,mrp:number)=>mrp>price?Math.round((1-price/mrp)*100):0;
