import http.server,os,sys
os.chdir(sys.argv[1]); CSP="default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data: blob:; connect-src https://pointcast.xyz; base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
class H(http.server.SimpleHTTPRequestHandler):
    extensions_map={**http.server.SimpleHTTPRequestHandler.extensions_map,'.js':'application/javascript','.woff2':'font/woff2'}
    def end_headers(self):
        if self.path.startswith('/day/'): self.send_header('Content-Security-Policy',CSP); self.send_header('X-Content-Type-Options','nosniff')
        super().end_headers()
    def log_message(self,*a): pass
http.server.ThreadingHTTPServer(('127.0.0.1',int(sys.argv[2])),H).serve_forever()
