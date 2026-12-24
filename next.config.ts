import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Empêche `next dev` d'ajouter des fichiers au projet
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
