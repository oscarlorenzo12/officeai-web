"""Extract public OSM business candidates to a separate attributed JSONL dataset."""
import argparse, json
import osmium
TAGS={("shop","hairdresser"):"Peluquería",("shop","car_repair"):"Taller mecánico",("office","estate_agent"):"Inmobiliaria",("craft","builder"):"Reformas",("amenity","language_school"):"Academia"}
class Extract(osmium.SimpleHandler):
    def __init__(self,out):
        super().__init__()
        self.out=out
    def emit(self,obj,kind):
        name=obj.tags.get("name","").strip()
        if not name:return
        sector=next((v for (k,t),v in TAGS.items() if obj.tags.get(k)==t),None)
        if not sector:return
        city=obj.tags.get("addr:city") or obj.tags.get("addr:town") or obj.tags.get("addr:village")
        row={"source_id":f"{kind}/{obj.id}","name":name,"sector":sector,"city":city,"website":obj.tags.get("contact:website") or obj.tags.get("website"),"source_url":f"https://www.openstreetmap.org/{kind}/{obj.id}","attribution":"© OpenStreetMap contributors","license":"ODbL-1.0","verification_required":True}
        self.out.write(json.dumps(row,ensure_ascii=False)+"\n")
    def node(self,obj):self.emit(obj,"node")
    def way(self,obj):self.emit(obj,"way")
    def relation(self,obj):self.emit(obj,"relation")
if __name__=="__main__":
    p=argparse.ArgumentParser()
    p.add_argument("pbf")
    p.add_argument("output")
    a=p.parse_args()
    with open(a.output,"w",encoding="utf-8") as out:
        Extract(out).apply_file(a.pbf,locations=False)
