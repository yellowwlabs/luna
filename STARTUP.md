# Luna Project Startup Guide

Complete guide to set up Luna locally for development, testing, and contribution.

## Prerequisites

Ensure you have installed:
- **Node.js** 18+ (`node --version`)
- **pnpm** 8+ (`pnpm --version`) — install with `npm install -g pnpm`
- **Docker** & **Docker Compose** (for local blockchain, indexer, proof server, IPFS)
- **Git** (for cloning and version control)

Verify installations:
```bash
node --version    # v18.0.0 or higher
pnpm --version    # 8.0.0 or higher
docker --version  # Docker 20.10+ recommended
git --version     # 2.30+
```

## 1. Clone & Install

```bash
# Clone the repository
git clone https://github.com/yellowwlabs/luna.git
cd luna

# Install dependencies (uses pnpm workspaces)
pnpm install

# Verify installation
pnpm list --depth=0
```

This installs dependencies across three workspaces: `contracts`, `api`, and `ui`.

## 2. Configure Environment

Copy environment template and customize:

```bash
cp .env.example .env
```

Edit `.env` with your configuration:
```env
# Midnight Network Configuration
MIDNIGHT_NODE_URL=http://localhost:8000/graphql
MIDNIGHT_INDEXER_URL=http://localhost:8080
MIDNIGHT_PROOF_SERVER_URL=http://localhost:9000

# Pinata/IPFS Configuration
PINATA_API_KEY=your_pinata_api_key
PINATA_API_SECRET=your_pinata_api_secret
PINATA_JWT=your_pinata_jwt

# API Port
API_PORT=3000

# UI Port
UI_PORT=5173
```

**For local development**, the Docker Compose services provide default endpoints. Get a free Pinata account at [pinata.cloud](https://pinata.cloud) for IPFS storage.

## 3. Start Local Blockchain & Services

Luna requires four services running locally:

### Option A: Start All Services Together
```bash
# From the root directory
docker-compose -f docker/midnight/node/compose.yaml \
               -f docker/midnight/indexer/compose.yaml \
               -f docker/midnight/proofserver/compose.yaml \
               -f docker/ipfs/compose.yaml up -d
```

### Option B: Start Services Individually

**Midnight Node** (blockchain):
```bash
cd docker/midnight/node
docker-compose up -d
# Wait ~30s for node to start
docker logs -f midnight-node
```

**Midnight Indexer** (reads blockchain state):
```bash
cd docker/midnight/indexer
docker-compose up -d
docker logs -f midnight-indexer
```

**Midnight Proof Server** (generates ZK proofs):
```bash
cd docker/midnight/proofserver
docker-compose up -d
docker logs -f midnight-proof-server
```

**IPFS / Pinata Local** (encrypted storage):
```bash
cd docker/ipfs
docker-compose up -d
docker logs -f ipfs
```

Verify all services are healthy:
```bash
docker ps | grep midnight
docker ps | grep ipfs
```

## 4. Build the Project

```bash
# Build all workspaces
pnpm run build

# Output:
# ✓ contracts - compiled Compact → JavaScript + types
# ✓ api - TypeScript compiled
# ✓ ui - React + Vite bundled
```

Type check:
```bash
pnpm run typecheck
```

Lint code:
```bash
pnpm run lint
```

Run tests:
```bash
pnpm test
```

## 5. Start Development Servers

### Option A: Start All Servers
```bash
# Terminal 1: API server
cd api && pnpm run dev

# Terminal 2: UI dev server
cd ui && pnpm run dev

# Terminal 3: Watch contract changes (optional)
cd contracts && pnpm run watch-compact
```

### Option B: Start Individually

**API Server** (handles proof verification, storage):
```bash
cd api
pnpm run dev
# API listens on http://localhost:3000
```

**UI Dev Server** (React with hot reload):
```bash
cd ui
pnpm run dev
# UI listens on http://localhost:5173
```

Visit http://localhost:5173 in your browser.

## 6. Verify the Setup

### API Health Check
```bash
curl http://localhost:3000/health
# Expected: {"status":"ok","timestamp":"..."}
```

### UI Load Check
Open http://localhost:5173 in browser.
- See three form pages (Airline, Hackathon, Legal Evidence)
- Forms should load without errors

### Contract Compilation
```bash
cd contracts
pnpm run compact
# Outputs: src/managed/luna-contracts/ (auto-generated types & circuits)
```

### Blockchain Sync Check
```bash
# Check indexer is syncing
curl http://localhost:8080/graphql -X POST -H "Content-Type: application/json" \
  -d '{"query":"{ status { height } }"}' 2>/dev/null | jq .
```

## 7. Development Workflow

### Edit Smart Contracts
1. Edit `contracts/src/luna.compact`
2. Run compilation: `cd contracts && pnpm run compact`
3. Types auto-update in `contracts/src/managed/`
4. Rebuild: `pnpm run build`

### Edit Backend API
1. Edit files in `api/src/`
2. Restart API server: `pnpm run dev`
3. API hot-reloads on save

### Edit React UI
1. Edit files in `ui/src/`
2. Browser auto-refreshes (Vite hot reload)
3. No rebuild needed during development

### Add New Dependencies
```bash
# Add to a specific workspace
pnpm add <package> --filter contracts
pnpm add <package> --filter api
pnpm add <package> --filter ui

# Or add to root (global)
pnpm add -w <package>
```

## 8. Troubleshooting

### "Cannot connect to Midnight node"
```bash
# Check node is running and healthy
docker logs midnight-node | tail -20

# Restart node
docker-compose -f docker/midnight/node/compose.yaml restart

# Verify endpoint
curl http://localhost:8000/graphql
```

### "Port already in use"
```bash
# Find process using port 3000 (API)
lsof -i :3000
kill -9 <PID>

# Or change port in .env
API_PORT=3001
```

### "Compact compilation fails"
```bash
# Verify Compact compiler is installed
cd contracts && pnpm ls @midnight-ntwrk/compact-js

# Rebuild
pnpm run build
```

### "Vite hot reload not working"
```bash
# Kill dev server, clear cache, restart
pkill -f "vite"
rm -rf ui/dist ui/node_modules/.vite
cd ui && pnpm run dev
```

### "Tests fail"
```bash
# Clear test cache
pnpm test -- --clearCache

# Run with verbose output
pnpm test -- --reporter=verbose
```

## 9. Common Commands

```bash
# Root workspace
pnpm install          # Install all dependencies
pnpm run build        # Build all workspaces
pnpm run typecheck    # Type check all
pnpm run lint         # Lint all
pnpm test             # Test all

# Contracts workspace
cd contracts
pnpm run compact      # Compile .compact → circuit + types
pnpm run build        # Compile TypeScript
pnpm test             # Run contract tests

# API workspace
cd api
pnpm run dev          # Start dev server
pnpm run build        # Build

# UI workspace
cd ui
pnpm run dev          # Start Vite dev server
pnpm run build        # Build production bundle
pnpm run preview      # Preview production build locally
pnpm run typecheck    # Type check React code
pnpm run lint         # Lint React code
```

## 10. Docker Service Management

### View All Running Services
```bash
docker ps --filter "label=project=luna"
```

### Stop All Services
```bash
docker-compose -f docker/midnight/node/compose.yaml down
docker-compose -f docker/midnight/indexer/compose.yaml down
docker-compose -f docker/midnight/proofserver/compose.yaml down
docker-compose -f docker/ipfs/compose.yaml down
```

### View Service Logs
```bash
# Follow Midnight node logs
docker logs -f midnight-node

# View indexer logs
docker logs -f midnight-indexer

# View proof server logs
docker logs -f midnight-proof-server

# View IPFS logs
docker logs -f ipfs
```

### Reset Services (Clean Slate)
```bash
# Stop and remove containers (data is lost)
docker-compose -f docker/midnight/node/compose.yaml down -v
docker-compose -f docker/midnight/indexer/compose.yaml down -v
docker-compose -f docker/midnight/proofserver/compose.yaml down -v
docker-compose -f docker/ipfs/compose.yaml down -v

# Restart fresh
docker-compose -f docker/midnight/node/compose.yaml up -d
# ... etc for other services
```

## 11. Next Steps

- **Read the PRD**: See `docs/prd.md` for detailed feature specs
- **Explore Smart Contracts**: Start in `contracts/src/luna.compact`
- **Check API Routes**: See `api/src/routes/` for endpoints
- **Review UI Components**: Explore `ui/src/pages/` for form implementations
- **Join Discord**: Get support from the Midnight community

## 12. Resources

- **Midnight Network Docs**: https://midnight-js-docs.example.com
- **Compact Language Guide**: https://midnight-js-docs.example.com/compact
- **Zero-Knowledge Proofs**: https://docs.midnight.network
- **Pinata IPFS**: https://docs.pinata.cloud

---

**Setup complete!** You're ready to develop on Luna. Start with step 5 to launch dev servers, then visit http://localhost:5173 to see the UI.
