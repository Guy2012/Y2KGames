#!/usr/bin/env python3
"""Run the site locally:  python3 serve.py   ->  http://localhost:8000"""
import http.server, socketserver, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".unityweb": "application/octet-stream", ".wasm": "application/wasm"}
with socketserver.TCPServer(("", 8000), H) as s:
    print("Serving on http://localhost:8000"); s.serve_forever()
