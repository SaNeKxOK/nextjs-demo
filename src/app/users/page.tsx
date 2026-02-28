import type { Metadata } from "next";
import Link from "next/link";
import { getUsers } from "@/lib/api";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Users",
  description: "Meet the DevHub community members.",
};

export default async function UsersPage() {
  const users = await getUsers();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-8 text-3xl font-bold">Users</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {users.map((user) => (
          <Link
            key={user.id}
            href={`/users/${user.username}`}
            className="group rounded-lg border border-border p-6 text-center transition-colors hover:border-primary/50 hover:bg-accent/50"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <Image
              src={user.avatar}
              alt={user.name}
              width={64}
              height={64}
              className="mx-auto mb-3 h-16 w-16 rounded-full"
            />
            <h2 className="font-semibold group-hover:text-primary transition-colors">
              {user.name}
            </h2>
            <p className="text-xs text-muted">@{user.username}</p>
            <p className="mt-2 text-sm text-muted">{user.bio}</p>
            <span className="mt-2 inline-block rounded-full bg-accent px-2 py-0.5 text-xs font-medium capitalize text-primary">
              {user.role}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
