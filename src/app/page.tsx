import Image from "next/image";
import Link from "next/link";
import { getLastPost } from "@/lib/api";
import PostList from "@/components/PostList";

export default async function Home() {
  const posts = await getLastPost();
  return (
    <>
    <div className="main-heading">
      <h1>Welcome to ABC News</h1>
      <p className="subtitle">Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis vitae saepe distinctio amet rem exercitationem enim odio consectetur nemo repellat!</p>
    </div>
    <PostList posts={posts}/>
    </>
  );
}
