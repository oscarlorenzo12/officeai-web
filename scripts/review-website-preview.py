#!/usr/bin/env python3
"""Local review only: no CRM writes, no email harvesting or sending."""
import argparse, csv, time, urllib.request, urllib.error, urllib.robotparser, socket, ipaddress, http.client, ssl
from urllib.parse import urlsplit
from html.parser import HTMLParser
AGENT="OfficeAIReview"
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs): return None
class Links(HTMLParser):
    def __init__(self):
        super().__init__(); self.contact=False
    def handle_starttag(self,tag,attrs):
        if tag=="a":
            href=dict(attrs).get("href","") or ""
            if any(x in href.lower() for x in ("contact","contacto","kontakt","mailto:")): self.contact=True
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("input"); p.add_argument("output")
    p.add_argument("--limit",type=int,choices=range(1,501),default=10)
    a=p.parse_args()
    def fetch(url):
        u=urlsplit(url)
        if u.scheme not in ('http','https') or not u.hostname or u.username or u.password or u.port not in (None,80,443): raise ValueError('invalid URL')
        addresses=socket.getaddrinfo(u.hostname,u.port or (443 if u.scheme=='https' else 80),type=socket.SOCK_STREAM)
        if not addresses or any(not ipaddress.ip_address(a[4][0]).is_global for a in addresses): raise ValueError('non-public address')
        # Connect only to an address from the validated DNS response.
        port=u.port or (443 if u.scheme=="https" else 80)
        ip=addresses[0][4][0]
        conn=(http.client.HTTPSConnection(u.hostname,port,timeout=10,context=ssl.create_default_context()) if u.scheme=="https" else http.client.HTTPConnection(u.hostname,port,timeout=10))
        conn._create_connection=lambda address,timeout,source_address=None: socket.create_connection((ip,port),timeout,source_address)
        try:
            target=(u.path or "/")+("?" + u.query if u.query else "")
            conn.request("GET",target,headers={"User-Agent":AGENT})
            r=conn.getresponse()
            if r.status!=200: raise OSError("HTTP status "+str(r.status))
            return r.read(524288).decode("utf-8","replace")
        finally:
            conn.close()
    with open(a.input,encoding="utf-8-sig",newline="") as f:
        rows=list(csv.DictReader(f))
    # Explicit human approval of domains required before any network request.
    approved=[r for r in rows if r.get("domain_review_approved")=="yes"][:a.limit]
    if not approved:
        print("No approved domains; no network requests.")
    fields=["name","website","source","website_status","contact_link_detected","outreach_authorized"]
    with open(a.output,"w",encoding="utf-8-sig",newline="") as f:
        w=csv.DictWriter(f,fieldnames=fields);w.writeheader()
        for r in approved:
            url=r["website"]; status="manual_review"; contact="unknown"
            try:
                u=urlsplit(url)
                if u.scheme not in ("http","https") or not u.hostname or u.username or u.password or u.port not in (None,80,443): raise ValueError("invalid URL")
                rp=urllib.robotparser.RobotFileParser()
                rp.parse(fetch(u.scheme+"://"+u.netloc+"/robots.txt").splitlines())
                if not rp.can_fetch(AGENT,url): status="robots_denied"
                else:
                    rate=rp.request_rate(AGENT)
                    delay=max(3,rp.crawl_delay(AGENT) or 0,rate.seconds/rate.requests if rate and rate.requests else 0)
                    if delay>30: status="manual_review_delay"
                    else:
                        time.sleep(delay)
                        parser=Links();parser.feed(fetch(url));status="reachable";contact="yes" if parser.contact else "not_detected"
            except (ValueError,OSError,urllib.error.URLError): status="manual_review_error"
            row=dict(name=r["name"],website=url,source=r["source"],website_status=status,contact_link_detected=contact,outreach_authorized="no")
            w.writerow({k:("'"+v if v.startswith(("=","+","-","@","\t","\r")) else v) for k,v in row.items()})
            time.sleep(3)
    print(f"Reviewed {len(approved)} approved rows; no outreach authorized.")
if __name__=="__main__": main()
