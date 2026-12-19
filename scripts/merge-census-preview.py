#!/usr/bin/env python3
"""Merge local census CSVs without CRM writes or external requests."""
import argparse, csv, re, unicodedata
from pathlib import Path
from urllib.parse import urlsplit

def norm(s):
    return " ".join(re.sub(r"[^\w]+"," ",unicodedata.normalize("NFKD",s.casefold()).encode("ascii","ignore").decode()).split())

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("inputs",nargs="+",type=Path)
    p.add_argument("--output",type=Path,default=Path("census-merged.csv"))
    a=p.parse_args()
    fields=["name","city","region","sector","website","source","status","priority","possible_duplicate"]
    rows=[]; sources=set(); keys=set(); duplicates=0
    high={"estate_agent","dentist","clinic","veterinary","car_repair"}
    for path in a.inputs:
        with path.open(encoding="utf-8-sig",newline="") as f:
            reader=csv.DictReader(f)
            if not set(fields[:7]).issubset(reader.fieldnames or []):
                raise ValueError(f"Unexpected columns: {path}")
            for r in reader:
                source=r["source"].strip()
                if not source or not r["name"].strip(): continue
                if source in sources:
                    duplicates+=1
                    continue
                sources.add(source)
                key=(norm(r["name"]),norm(r["city"]),norm(r["region"]))
                possible=bool(key[1] and key in keys)
                keys.add(key)
                web=r["website"].strip()
                try:
                    valid=urlsplit(web).scheme in {"http","https"} and bool(urlsplit(web).hostname)
                except ValueError:
                    valid=False
                row={k:r[k] for k in fields[:7]}
                row.update(status="census_only",priority="high_review" if valid and r["sector"] in high else "standard_review",possible_duplicate="yes" if possible else "no")
                rows.append(row)
    rows.sort(key=lambda r:(r["priority"]!="high_review",r["possible_duplicate"]=="yes",r["region"],r["name"]))
    with a.output.open("w",encoding="utf-8-sig",newline="") as f:
        w=csv.DictWriter(f,fieldnames=fields);w.writeheader()
        for row in rows:
            w.writerow({k:("'"+v if v.startswith(("=","+","-","@","\t","\r")) else v) for k,v in row.items()})
    print(f"Unique source records: {len(rows)}; exact source duplicates removed: {duplicates}; high review: {sum(r['priority']=='high_review' for r in rows)}; possible duplicates: {sum(r['possible_duplicate']=='yes' for r in rows)}")
if __name__=="__main__": main()
