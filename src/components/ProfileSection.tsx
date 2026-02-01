import { motion } from "framer-motion";
import { User as UserIcon, Mail, MapPin, Calendar } from "lucide-react";
import { User } from "@supabase/supabase-js";

interface ProfileSectionProps {
  user: User | null;
}

export const ProfileSection = ({ user }: ProfileSectionProps) => {
  return (
    <div className="max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl font-display font-bold mb-2 flex items-center gap-3">
          <UserIcon className="w-8 h-8 text-primary" /> Profile
        </h1>
        <p className="text-muted-foreground">Manage your account settings</p>
      </motion.div>

      <motion.div className="glass-card p-8 rounded-2xl" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex items-center gap-6 mb-8">
          <div className="w-20 h-20 rounded-2xl bg-primary/20 flex items-center justify-center">
            <UserIcon className="w-10 h-10 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-display font-bold">{user?.user_metadata?.full_name || "Farmer"}</h2>
            <p className="text-muted-foreground">Smart Farmer</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
            <Mail className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="font-medium">{user?.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
            <MapPin className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Location</p>
              <p className="font-medium">Karnataka, India</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-secondary/50 rounded-xl">
            <Calendar className="w-5 h-5 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Member Since</p>
              <p className="font-medium">{user?.created_at ? new Date(user.created_at).toLocaleDateString() : "Today"}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
