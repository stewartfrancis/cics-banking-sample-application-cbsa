#!/bin/bash

# Status script for CICS Banking Sample Application Test Backend
# This script checks if the server is running and displays status information

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
PID_FILE="$PROJECT_DIR/server.pid"
LOG_FILE="$PROJECT_DIR/server.log"
PORT="${PORT:-8080}"

echo -e "${BLUE}=== CICS Banking Test Backend Status ===${NC}"
echo ""

# Check PID file
if [ -f "$PID_FILE" ]; then
    SERVER_PID=$(cat "$PID_FILE")
    echo -e "${YELLOW}PID File:${NC} $PID_FILE"
    echo -e "${YELLOW}Stored PID:${NC} $SERVER_PID"
    
    # Check if process is actually running
    if ps -p $SERVER_PID > /dev/null 2>&1; then
        echo -e "${GREEN}Status: ✓ RUNNING${NC}"
        echo ""
        
        # Get process details
        echo -e "${YELLOW}Process Details:${NC}"
        ps -p $SERVER_PID -o pid,ppid,user,%cpu,%mem,etime,command | tail -n +2
        echo ""
        
        # Check port
        if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
            echo -e "${GREEN}Port $PORT: ✓ LISTENING${NC}"
            echo ""
            echo -e "${YELLOW}Network Connections:${NC}"
            lsof -Pi :$PORT -sTCP:LISTEN
        else
            echo -e "${RED}Port $PORT: ✗ NOT LISTENING${NC}"
            echo -e "${YELLOW}Warning: Process is running but not listening on expected port${NC}"
        fi
        
        echo ""
        echo -e "${YELLOW}Access Points:${NC}"
        echo -e "  📚 API Documentation: ${BLUE}http://localhost:$PORT/api-docs/${NC}"
        echo -e "  📄 OpenAPI Spec:      ${BLUE}http://localhost:$PORT/openapi${NC}"
        echo -e "  🔌 API Base URL:      ${BLUE}http://localhost:$PORT${NC}"
        
        # Show recent log entries
        if [ -f "$LOG_FILE" ]; then
            echo ""
            echo -e "${YELLOW}Recent Log Entries (last 5 lines):${NC}"
            tail -n 5 "$LOG_FILE" | sed 's/^/  /'
        fi
        
    else
        echo -e "${RED}Status: ✗ NOT RUNNING${NC}"
        echo -e "${YELLOW}PID file exists but process is not running (stale PID file)${NC}"
        echo -e "${YELLOW}Run './scripts/start-server.sh' to start the server${NC}"
    fi
else
    echo -e "${YELLOW}PID File:${NC} Not found"
    echo -e "${RED}Status: ✗ NOT RUNNING${NC}"
    
    # Check if something else is using the port
    if lsof -Pi :$PORT -sTCP:LISTEN -t >/dev/null 2>&1; then
        echo ""
        echo -e "${YELLOW}Warning: Another process is using port $PORT:${NC}"
        lsof -Pi :$PORT -sTCP:LISTEN
    fi
    
    echo ""
    echo -e "${YELLOW}Run './scripts/start-server.sh' to start the server${NC}"
fi

echo ""
echo -e "${BLUE}========================================${NC}"

# Made with Bob
