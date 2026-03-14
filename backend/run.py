#!/usr/bin/env python3
"""
VidyaMitra Backend Server
Run this script to start the backend server on port 8001
"""

import os
import sys
import uvicorn
from pathlib import Path

# Add backend directory to path
sys.path.insert(0, str(Path(__file__).parent))

if __name__ == "__main__":
    # Configuration
    host = os.getenv("SERVER_HOST", "0.0.0.0")
    port = int(os.getenv("SERVER_PORT", "8001"))
    reload = os.getenv("ENV", "development") == "development"
    
    print("=" * 60, flush=True)
    print("VidyaMitra Backend Server", flush=True)
    print("=" * 60, flush=True)
    print(f"Starting server on http://{host}:{port}", flush=True)
    print(f"Environment: {os.getenv('ENV', 'development')}", flush=True)
    print(f"Reload: {reload}", flush=True)
    print("=" * 60, flush=True)
    
    try:
        uvicorn.run(
            "app.main:app",
            host=host,
            port=port,
            reload=reload,
            log_level=os.getenv("LOG_LEVEL", "info").lower(),
        )
    except Exception as e:
        print(f"ERROR starting server: {e}", flush=True)
        raise
