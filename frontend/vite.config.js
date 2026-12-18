import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Preferred Wi-Fi IP address
const PREFERRED_IP = '172.24.108.152'

// Identify virtual network adapter IPs
function isLikelyVirtualIP(ip) {
  // VirtualBox host-only network
  if (ip.startsWith('192.168.56.')) {
    return true
  }

  // Docker Toolbox network
  if (ip.startsWith('192.168.99.')) {
    return true
  }

  const parts = ip.split('.').map(Number)

  // Docker / WSL2 / Hyper-V virtual network
  if (
    parts[0] === 172 &&
    parts[1] >= 16 &&
    parts[1] <= 31
  ) {
    return true
  }

  // Tailscale / VPN range
  if (
    parts[0] === 100 &&
    parts[1] >= 64 &&
    parts[1] <= 127
  ) {
    return true
  }

  return false
}

// Show only one Network URL
function singleNetworkUrl() {
  return {
    name: 'single-network-url',

    configureServer(server) {
      server.printUrls = () => {
        const urls = server.resolvedUrls

        if (!urls) return

        // Show Local URL
        if (urls.local[0]) {
          console.log(`  ➜  Local:   ${urls.local[0]}`)
        }

        // Get IP address from URL
        const getIp = (url) => {
          return url.match(/:\/\/([^:]+):/)?.[1]
        }

        // Find the preferred Wi-Fi IP
        const preferredUrl = urls.network.find(
          (url) => getIp(url) === PREFERRED_IP
        )

        // Show only the preferred Wi-Fi Network URL
        if (preferredUrl) {
          console.log(`  ➜  Network: ${preferredUrl}`)
          return
        }

        // If preferred IP is not found,
        // find another non-virtual network address
        const realUrls = urls.network.filter((url) => {
          const ip = getIp(url)

          return ip && !isLikelyVirtualIP(ip)
        })

        if (realUrls[0]) {
          console.log(`  ➜  Network: ${realUrls[0]}`)
        } else if (urls.network[0]) {
          console.log(`  ➜  Network: ${urls.network[0]}`)
        } else {
          console.log(
            '  ➜  Network: none detected — check your Wi-Fi connection'
          )
        }
      }
    },
  }
}

// Vite configuration
export default defineConfig({
  plugins: [
    react(),
    singleNetworkUrl(),
  ],

  server: {
    // Allow access from other devices on the same Wi-Fi
    host: true,

    // Frontend port
    port: 5173,
  },
})