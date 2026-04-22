import { Card, CardContent } from "@/components/ui/card";
import type { User } from "@/services/userService";
import {
  Mail,
  Globe,
  MapPin,
  Phone,
} from "lucide-react";

type Props = {
  user: User;
};

export default function UserCard({ user }: Props) {
  const fullAddress = `${user.address.street}, ${user.address.suite}, ${user.address.city}`;

  return (
    <Card className="rounded-2xl shadow-sm hover:shadow-md transition border bg-white">
      <CardContent className="p-5 space-y-4">
        {/* Header */}
        <div>
          <h2 className="text-lg font-semibold">{user.name}</h2>
          <p className="text-sm text-muted-foreground">
            {user.company.name}
          </p>
        </div>

        {/* Info */}
        <div className="space-y-3 text-sm">
          <div className="flex gap-2 items-start">
            <Mail size={16} className="mt-0.5 text-muted-foreground" />
            <span>{user.email}</span>
          </div>

          <div className="flex gap-2 items-start">
            <Phone size={16} className="mt-0.5 text-muted-foreground" />
            <span>{user.phone}</span>
          </div>

          <div className="flex gap-2 items-start">
            <Globe size={16} className="mt-0.5 text-muted-foreground" />
            <a
              href={`https://${user.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              {user.website}
            </a>
          </div>

          <div className="flex gap-2 items-start">
            <MapPin size={16} className="mt-0.5 text-muted-foreground" />
            <span>{fullAddress}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}