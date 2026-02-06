#!/bin/bash

# Restart script for CICS Banking Sample Application Test Backend
# This script stops and then starts the server

set -e

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

echo -e "${GREEN}Restarting CICS Banking Test Backend...${NC}"
echo ""

# Stop the server
"$SCRIPT_DIR/stop-server.sh"

echo ""
echo -e "${YELLOW}Waiting 2 seconds before restart...${NC}"
sleep 2
echo ""

# Start the server
"$SCRIPT_DIR/start-server.sh"

# Made with Bob
