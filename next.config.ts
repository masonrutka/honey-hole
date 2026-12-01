import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next's dev server blocks its own client resources (HMR, chunks) when they
  // are requested cross-origin. Testing on a phone over the LAN counts as
  // cross-origin, and without this React never hydrates there -- links still
  // work, but anything interactive silently does not. Dev-only; ignored in
  // production builds.
  // Each entry is a LAN address this machine has had. They change with DHCP,
  // so when testing on a phone stops working, the new address goes here --
  // the symptom is subtle: links still work, but nothing interactive does,
  // because React never hydrates.
  allowedDevOrigins: ["192.168.1.91", "10.141.34.70", "10.140.235.77", "localhost", "127.0.0.1"],
};

export default nextConfig;
