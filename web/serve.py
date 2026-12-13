#!/usr/bin/env python3
"""Zero-dependency multi-threaded localhost HTTP server for the CanTax v2 Visual Atlas."""
import http.server
import os
import socketserver
import sys
from pathlib import Path

PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8765
WEB_DIR = Path(__file__).resolve().parent
os.chdir(WEB_DIR)


class ReusableThreadingServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True


with ReusableThreadingServer(("127.0.0.1", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"CanTax v2 Visual Atlas serving at http://127.0.0.1:{PORT}", flush=True)
    httpd.serve_forever()
