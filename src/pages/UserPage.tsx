import { useEffect, useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { getUsers, type User } from "@/services/userService";
import UserCard from "@/components/common/UserCard";
import UserCardSkeleton from "@/components/common/UserCardSkeleton";
import { SearchX } from "lucide-react";
import { motion } from "framer-motion";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getUsers();
        setUsers(data);
      } catch {
        setError("Gagal mengambil data user");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(debouncedSearch.toLowerCase()),
    );
  }, [users, debouncedSearch]);

  return (
    <div className="min-h-screen bg-muted px-4 py-6 sm:py-10">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="space-y-2 text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold">User Directory</h1>
          <p className="text-sm sm:text-base text-muted-foreground">
            Search users from public API
          </p>
        </div>

        {/* Search */}
        <Input
          placeholder="Cari user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:max-w-md bg-white"
        />

        {/* Error */}
        {error && <p className="text-red-500">{error}</p>}

        {/* Loading Skeleton */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <UserCardSkeleton key={index} />
            ))}
          </div>
        )}

        {/* Data */}
        {!loading && !error && (
          <>
            {filteredUsers.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {filteredUsers.map((user, index) => (
                  <motion.div
                    key={user.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.35,
                      delay: index * 0.05,
                    }}
                    whileHover={{
                      y: -4,
                      scale: 1.02,
                    }}
                  >
                    <UserCard user={user} />
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center space-y-4">
                <div className="bg-white p-5 rounded-full shadow">
                  <SearchX className="w-10 h-10 text-muted-foreground" />
                </div>

                <div>
                  <h2 className="font-semibold text-lg">
                    User tidak ditemukan
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Coba gunakan kata kunci lain.
                  </p>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
