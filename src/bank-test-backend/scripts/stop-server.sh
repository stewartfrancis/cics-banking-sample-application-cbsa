#!/bin/bash

# Stop script for CICS Banking Sample Application Test Backend
# This script stops the Node.js server using the saved PID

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
PORT="${PORT:-8080}"

echo -e "${GREEN}Stopping CICS Banking Test Backend...${NC}"

# Check if PID file exists
if [ ! -f "$PID_FILE" ]; then
    echo -e "${YELLOW}No PID file found. Server may not be running.${NC}"
    
    # Check if something is running on the port
    if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo -e "${YELLOW}Found process on port $PORT:${NC}"
        lsof -Pi :$PORT -sTCP:LISTEN
        echo ""
        read -p "Do you want to kill this process? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            PID=$(lsof -ti:$PORT)
            kill -15 $PID 2>/dev/null || kill -9 $PID 2>/dev/null
            echo -e "${GREEN}✓ Process killed${NC}"
        fi
    else
        echo -e "${GREEN}No process found on port $PORT${NC}"
    fi
    exit 0
fi

# Read PID from file
SERVER_PID=$(cat "$PID_FILE")

# Check if process is running
if ! ps -p $SERVER_PID > /dev/null 2>&1; then
    echo -e "${YELLOW}Server process (PID: $SERVER_PID) is not running${NC}"
    rm -f "$PID_FILE"
    exit 0
fi

# Try graceful shutdown first (SIGTERM)
echo -e "${YELLOW}Sending SIGTERM to process $SERVER_PID...${NC}"
kill -15 $SERVER_PID 2>/dev/null

# Wait up to 10 seconds for graceful shutdown
COUNTER=0
while ps -p $SERVER_PID > /dev/null 2>&1 && [ $COUNTER -lt 10 ]; do
    sleep 1
    COUNTER=$((COUNTER + 1))
    echo -n "."
done
echo ""

# Check if process is still running
if ps -p $SERVER_PID > /dev/null 2>&1; then
    echo -e "${YELLOW}Process still running, sending SIGKILL...${NC}"
    kill -9 $SERVER_PID 2>/dev/null
    sleep 1
fi

# Verify process is stopped
if ps -p $SERVER_PID > /dev/null 2>&1; then
    echo -e "${RED}✗ Failed to stop server (PID: $SERVER_PID)${NC}"
    exit 1
else
    echo -e "${GREEN}✓ Server stopped successfully${NC}"
    rm -f "$PID_FILE"
    
    # Also kill any child processes that might be lingering
    pkill -P $SERVER_PID 2>/dev/null || true
    
    # Double-check port is free
    if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo -e "${YELLOW}Warning: Port $PORT is still in use by another process${NC}"
        lsof -Pi :$PORT -sTCP:LISTEN
    else
        echo -e "${GREEN}Port $PORT is now free${NC}"
    fi
fi

# Made with Bob
