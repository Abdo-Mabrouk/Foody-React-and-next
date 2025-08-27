/** @type {import('next').NextConfig} */
const nextConfig = {
    images:{
        remotePatterns:[{
            protocol:"https",
            hostname:"cdn.dummyjson.com",
            pathname:"/recipe-images/*"
        }]
    }
};

export default nextConfig;

//        <Image src="https://cdn.dummyjson.com/recipe-images/1.webp"alt="Random Image"  width={600}  height={400}/>

