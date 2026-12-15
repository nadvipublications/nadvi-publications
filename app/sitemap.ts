import type {MetadataRoute} from "next";
export default function sitemap():MetadataRoute.Sitemap{return ["/","/jamal-ul-quran","/jamal-ul-quran/terms","/privacy-policy","/website-privacy","/contact"].map(path=>({url:"https://www.nadvipublications.online"+(path==="/"?"":path),priority:path==="/"?1:0.7}));}
