#!/usr/bin/env python3
"""Servidor local do RetroConsole Web.
Envia os cabeçalhos COOP/COEP que o emulador de PSP exige (SharedArrayBuffer)."""
import http.server, socketserver, webbrowser, os, sys, threading

PORTA = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class H(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map,
        ".wasm": "application/wasm", ".js": "text/javascript", ".mjs": "text/javascript",
        ".json": "application/json", ".data": "application/octet-stream", ".zip": "application/zip"}
    def end_headers(self):
        self.send_header("Cross-Origin-Opener-Policy", "same-origin")
        self.send_header("Cross-Origin-Embedder-Policy", "credentialless")
        self.send_header("Cross-Origin-Resource-Policy", "same-origin")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()
    def log_message(self, *a): pass

class S(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True

with S(("127.0.0.1", PORTA), H) as srv:
    url = f"http://localhost:{PORTA}/"
    print("RetroConsole Web rodando em", url)
    print("Feche esta janela para parar.")
    threading.Timer(0.8, lambda: webbrowser.open(url)).start()
    try: srv.serve_forever()
    except KeyboardInterrupt: pass
