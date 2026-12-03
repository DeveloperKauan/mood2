"""Launch ProbLab locally. No dependencies except Python 3."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import socket, sys, webbrowser, threading
ROOT=Path(__file__).resolve().parent
ALLOWED={'/','/index.html','/manifest.webmanifest','/sw.js','/icon-192.png','/icon-512.png','/favicon.ico'} | {'/assets/'+p.name for p in (ROOT/'assets').iterdir() if p.is_file()}
class Handler(SimpleHTTPRequestHandler):
    def __init__(self,*a,**kw): super().__init__(*a,directory=str(ROOT),**kw)
    def do_GET(self):
        if self.path.split('?',1)[0] not in ALLOWED: self.send_error(404);return
        super().do_GET()
    def do_HEAD(self):
        if self.path.split('?',1)[0] not in ALLOWED: self.send_error(404);return
        super().do_HEAD()
    def end_headers(self):
        self.send_header('Cache-Control','no-cache' if not self.path.startswith('/assets/') else 'private, max-age=604800');self.send_header('X-Content-Type-Options','nosniff');super().end_headers()

def lan_ip():
    try:
        with socket.socket(socket.AF_INET,socket.SOCK_DGRAM) as s:
            s.connect(('192.0.2.1',9));return s.getsockname()[0]
    except OSError:
        try:return socket.gethostbyname(socket.gethostname())
        except OSError:return 'IP_DO_COMPUTADOR'

if __name__=='__main__':
    local='--somente-pc' in sys.argv
    host='127.0.0.1' if local else '0.0.0.0'
    for port in range(8000,8010):
        try:server=ThreadingHTTPServer((host,port),Handler);break
        except OSError:continue
    else:raise SystemExit('Portas 8000 a 8009 ocupadas.')
    print('\nPROBLAB 5 em execucao\nComputador: http://localhost:%d/'%port,flush=True)
    if not local:print('Celular (mesma rede Wi-Fi): http://%s:%d/\nUse somente em rede confiavel. Nao exponha essa porta a internet.'%(lan_ip(),port),flush=True)
    print('Mantenha esta janela aberta. Ctrl+C para encerrar.\n',flush=True)
    threading.Timer(.8,lambda:webbrowser.open(f'http://localhost:{port}/')).start()
    try:server.serve_forever()
    except KeyboardInterrupt:pass
    finally:server.server_close()
