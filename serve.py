#!/usr/bin/env python3
"""One-line local server for offline use. WASM apps need an HTTP origin (file:// won't work)."""
import http.server, socketserver, webbrowser, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
PORT = 8765
webbrowser.open(f"http://localhost:{PORT}")
with socketserver.TCPServer(("", PORT), http.server.SimpleHTTPRequestHandler) as httpd:
    print(f"Lucerna BI Sandbox → http://localhost:{PORT}  (Ctrl+C to stop)")
    httpd.serve_forever()
