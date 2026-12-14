import importlib.util
import io
import json
import pathlib
import unittest
from types import SimpleNamespace
spec=importlib.util.spec_from_file_location("extractor",pathlib.Path(__file__).with_name("extract-commercial-osm.py"))
mod=importlib.util.module_from_spec(spec)
spec.loader.exec_module(mod)
class ExtractTests(unittest.TestCase):
    def test_candidate(self):
        out=io.StringIO()
        h=mod.Extract(out)
        h.node(SimpleNamespace(id=1,tags={"name":"Test","shop":"car_repair","addr:city":"Vigo"}))
        row=json.loads(out.getvalue())
        self.assertEqual(row["sector"],"Taller mecánico")
        self.assertEqual(row["city"],"Vigo")
        self.assertTrue(row["verification_required"])
    def test_exclusions(self):
        out=io.StringIO()
        h=mod.Extract(out)
        h.node(SimpleNamespace(id=2,tags={"shop":"hairdresser"}))
        h.node(SimpleNamespace(id=3,tags={"name":"Test","amenity":"clinic"}))
        self.assertEqual(out.getvalue(),"")
if __name__=="__main__":
    unittest.main()
