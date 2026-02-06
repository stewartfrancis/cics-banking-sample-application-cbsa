#!/bin/bash

# Start script for CICS Banking Sample Application Test Backend
# This script starts the Node.js server and saves the PID for later stopping

set -e

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
PID_FILE="$PROJECT_DIR/server.pid"
LOG_FILE="$PROJECT_DIR/server.log"
PORT="${PORT:-8080}"

echo -e "${GREEN}Starting CICS Banking Test Backend...${NC}"

# Check if server is already running
if [ -f "$PID_FILE" ]; then
    OLD_PID=$(cat "$PID_FILE")
    if ps -p "$OLD_PID" > /dev/null 2>&1; then
        echo -e "${YELLOW}Server is already running with PID $OLD_PID${NC}"
        echo -e "${YELLOW}Use './scripts/stop-server.sh' to stop it first${NC}"
        exit 1
    else
        echo -e "${YELLOW}Removing stale PID file${NC}"
        rm -f "$PID_FILE"
    fi
fi

# Check if port is in use
if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
    echo -e "${RED}Port $PORT is already in use!${NC}"
    echo -e "${YELLOW}Process using port $PORT:${NC}"
    lsof -Pi :$PORT -sTCP:LISTEN
    echo ""
    echo -e "${YELLOW}To kill the process, run:${NC}"
    echo "  lsof -ti:$PORT | xargs kill -9"
    exit 1
fi

# Change to project directory
cd "$PROJECT_DIR"

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
fi

# Start the server in background
echo -e "${GREEN}Starting server on port $PORT...${NC}"
nohup npm start > "$LOG_FILE" 2>&1 &
SERVER_PID=$!

# Save PID
echo $SERVER_PID > "$PID_FILE"

# Wait a moment and check if server started successfully
sleep 2

if ps -p $SERVER_PID > /dev/null 2>&1; then
    echo -e "${GREEN}✓ Server started successfully!${NC}"
    echo -e "${GREEN}  PID: $SERVER_PID${NC}"
    echo -e "${GREEN}  Port: $PORT${NC}"
    echo -e "${GREEN}  Log file: $LOG_FILE${NC}"
    echo ""
    echo -e "${GREEN}Access points:${NC}"
    echo -e "  📚 API Documentation: ${YELLOW}http://localhost:$PORT/api-docs/${NC}"
    echo -e "  📄 OpenAPI Spec:      ${YELLOW}http://localhost:$PORT/openapi${NC}"
    echo -e "  🔌 API Base URL:      ${YELLOW}http://localhost:$PORT${NC}"
    echo ""
    echo -e "${GREEN}To stop the server, run:${NC}"
    echo -e "  ${YELLOW}./scripts/stop-server.sh${NC}"
    echo ""
    echo -e "${GREEN}To view logs, run:${NC}"
    echo -e "  ${YELLOW}tail -f $LOG_FILE${NC}"
else
    echo -e "${RED}✗ Server failed to start${NC}"
    echo -e "${RED}Check the log file for details: $LOG_FILE${NC}"
    rm -f "$PID_FILE"
    exit 1
fi

# Made with Bob
