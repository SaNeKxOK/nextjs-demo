import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { getUserByUsername, getPostsByAuthor, getUsers } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { PostCard } from "@/components/post-card";
import { PostListSkeleton } from "@/components/skeletons";
import { User } from "@/lib/types";

interface UserPageProps {
  params: Promise<{ username: string }>;
}

export async function generateMetadata({
  params,
}: UserPageProps): Promise<Metadata> {
  const { username } = await params;
  const user = await getUserByUsername(username);

  if (!user) {
    return { title: "User Not Found" };
  }

  return {
    title: user.name,
    description: user.bio,
  };
}

async function UserPosts({ author }: { author: User }) {
  const posts = await getPostsByAuthor(author.id);
  const publishedPosts = posts.filter((p) => p.published);

  if (publishedPosts.length === 0) {
    return <p className="text-muted">No published posts yet.</p>;
  }

  return (
    <div className="grid gap-4">
      {publishedPosts.map((post) => {
        return <PostCard key={post.id} post={post} author={author} />;
      })}
    </div>
  );
}

export default async function UserPage({ params }: UserPageProps) {
  const { username } = await params;
  const user = await getUserByUsername(username);

  if (!user) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <nav className="mb-6 text-sm text-muted">
        <Link href="/users" className="hover:text-foreground transition-colors">
          Users
        </Link>
        <span className="mx-2">/</span>
        <span className="text-foreground">{user.name}</span>
      </nav>

      {/* User Profile */}
      <div className="mb-12 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={user.avatar}
          alt={user.name}
          className="h-24 w-24 rounded-full"
        />
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-bold">{user.name}</h1>
          <p className="text-muted">@{user.username}</p>
          <p className="mt-2 text-sm">{user.bio}</p>
          <div className="mt-2 flex items-center gap-3">
            <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium capitalize text-primary">
              {user.role}
            </span>
            <span className="text-xs text-muted">
              Joined {formatDate(user.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {/* User Posts */}
      <h2 className="mb-6 text-2xl font-bold">Posts by {user.name}</h2>
      <Suspense fallback={<PostListSkeleton count={3} />}>
        <UserPosts author={user} />
      </Suspense>
    </div>
  );
}
