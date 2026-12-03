"""Read public rental pages for the isolated worker over a systemd Unix socket."""

from http.server import BaseHTTPRequestHandler
import os
import socket
from socketserver import ThreadingMixIn, UnixStreamServer
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, ProxyHandler, Request, build_opener

from rental_multi_crawler import PROVIDERS, adapters, core


def public_routes():
    routes = {urlsplit(core.ORIGIN).netloc: core.canonical}
    for name in PROVIDERS:
        if name != "pinhome":
            adapter = adapters.Adapter(name, core)
            routes[urlsplit(adapter.origin).netloc] = adapter.canonical
    return routes


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def read_public_page(url):
    opener = build_opener(ProxyHandler({}), NoRedirect())
    request = Request(url, headers={"User-Agent": core.AGENT, "Accept": "text/html,text/plain,application/xml"})
    try:
        with opener.open(request, timeout=20) as response:
            status = response.getcode()
            if status != 200:
                return status, b""
            body = response.read(core.MAX_PAGE_BYTES + 1)
    except HTTPError as exc:
        with exc:
            return exc.code, b""
    except (URLError, OSError):
        return 502, b""
    return (413, b"") if len(body) > core.MAX_PAGE_BYTES else (200, body)


class FetchHandler(BaseHTTPRequestHandler):
    timeout = 25

    def log_message(self, format, *args):
        pass

    def do_GET(self):
        url = self.path[1:]
        try:
            if (len(url) > 2048 or not url.startswith("https://") or not url.isascii()
                    or any(c.isspace() for c in url) or "Content-Length" in self.headers
                    or "Transfer-Encoding" in self.headers):
                raise ValueError("Invalid request")
            normalize = self.server.routes[urlsplit(url).netloc]
            if normalize(url) != url:
                raise ValueError("URL is not canonical")
        except (KeyError, ValueError):
            status, body = 400, b""
        else:
            status, body = read_public_page(url)
        self.send_response(status)
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


class FetchServer(ThreadingMixIn, UnixStreamServer):
    daemon_threads = True

    def handle_error(self, request, client_address):
        # Neither request paths nor remote error bodies belong in the journal.
        pass


def main():
    if os.environ.get("LISTEN_PID") != str(os.getpid()) or os.environ.get("LISTEN_FDS") != "1":
        raise SystemExit("Start the fetcher through its systemd socket")
    with FetchServer("", FetchHandler, bind_and_activate=False) as server:
        server.socket.close()
        server.socket = socket.socket(fileno=3)
        server.routes = public_routes()
        server.serve_forever()


if __name__ == "__main__":
    main()
