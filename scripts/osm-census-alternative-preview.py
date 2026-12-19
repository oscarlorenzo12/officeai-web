#!/usr/bin/env python3
"""Manual OSM business census preview. No CRM writes, email collection or sending."""
import argparse, csv, json, urllib.request, urllib.parse
from pathlib import Path

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--region", choices=["Galicia","Comunidad de Madrid","Catalunya","Andalucía","Comunitat Valenciana","Aragón","País Vasco","Región de Murcia","Castilla y León"], default="Galicia")
    p.add_argument("--limit", type=int, default=1000, choices=range(1,1001), metavar="1..1000")
    p.add_argument("--output", default="officeai-census.csv")
    args = p.parse_args()
    query = '[out:json][timeout:90];area["boundary"="administrative"]["admin_level"="4"]["name"="'+args.region+'"]->.r;(nwr["name"]["office"~"^(estate_agent|accountant|lawyer|insurance|consulting)$"](area.r);nwr["name"]["shop"~"^(car_repair|beauty|optician|hairdresser)$"](area.r);nwr["name"]["amenity"~"^(dentist|clinic|veterinary)$"](area.r););out tags center '+str(args.limit)+';'
    # One bounded request; retry only transient gateway errors once.
    import time, urllib.error
    request = urllib.request.Request("https://overpass.private.coffee/api/interpreter?" + urllib.parse.urlencode({"data":query}), headers={"User-Agent":"OfficeAI-CensusPreview/1.1"})
    for attempt in range(2):
        try:
            with urllib.request.urlopen(request, timeout=100) as response:
                data=json.load(response)
            break
        except urllib.error.HTTPError as exc:
            if exc.code not in (502,503,504) or attempt:
                raise
            print("Transient gateway error; retrying once after 15 seconds", flush=True)
            time.sleep(15)
    if data.get("remark"):
        raise RuntimeError(data["remark"])
    rows=[]; seen=set()
    for element in data.get("elements",[]):
        t=element.get("tags",{})
        name=t.get("name","").strip()
        website=t.get("contact:website") or t.get("website","")
        city=t.get("addr:city","")
        key=(name.casefold(),city.casefold(),website.casefold())
        if not name or key in seen: continue
        seen.add(key)
        rows.append({"name":name,"city":city,"region":args.region,"sector":t.get("office") or t.get("shop") or t.get("amenity",""),"website":website,"source":"https://www.openstreetmap.org/"+element["type"]+"/"+str(element["id"]),"status":"census_only"})
    if not rows: raise RuntimeError("No census records returned; verify region and endpoint.")
    fields=["name","city","region","sector","website","source","status"]
    with Path(args.output).open("w",encoding="utf-8-sig",newline="") as f:
        writer=csv.DictWriter(f,fieldnames=fields); writer.writeheader()
        for row in rows:
            writer.writerow({k:("'"+v if v.startswith(("=","+","-","@","\t","\r")) else v) for k,v in row.items()})
    print(f"{len(rows)} census-only records; © OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/copyright")
if __name__=="__main__": main()
