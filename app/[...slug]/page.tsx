import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
export const metadata:Metadata={robots:{index:false,follow:true}};
const retired=new Set(["books","ebooks","audiobooks","new-releases","best-sellers","free-books","submit-a-book","submit-book","all-books","catalog","english","urdu","balochi","persian","arabic","authors","admin","account","library","cart","checkout","orders","wishlist","about-us","about","faq","terms-and-conditions","digital-refund-policy"]);
export default async function RetiredPage({params}:{params:Promise<{slug:string[]}>}){const {slug}=await params;if(retired.has(slug[0]))permanentRedirect("/");notFound();}
