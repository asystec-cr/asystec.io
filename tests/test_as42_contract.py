import copy, json, pathlib, unittest
from decimal import Decimal
from jsonschema import Draft202012Validator, FormatChecker
ROOT=pathlib.Path(__file__).resolve().parents[1]
DOC=ROOT/'docs'/'product'/'as42'
SCHEMA=json.loads((DOC/'read-only-contract.schema.json').read_text())
EXAMPLES=json.loads((DOC/'synthetic-examples.json').read_text())
TOOLS={'get_company_info':('companyInput','companyOutput'),'get_daily_collections':('dailyInput','dailyOutput')}
def validate(name,data):
    schema={'$schema':SCHEMA['$schema'],'$defs':SCHEMA['$defs'],'$ref':'#/$defs/'+name}
    return Draft202012Validator(schema,format_checker=FormatChecker()).is_valid(data)
class TestEvaluationContract(unittest.TestCase):
    def test_versioned_examples_and_closed_schema(self):
        Draft202012Validator.check_schema(SCHEMA)
        self.assertEqual(EXAMPLES['version'],'as42-eval-v0.1.0')
        self.assertTrue(EXAMPLES['synthetic'])
        self.assertEqual({x['tool'] for x in EXAMPLES['cases']},set(TOOLS))
        for c in EXAMPLES['cases']:
            a,b=TOOLS[c['tool']]
            self.assertTrue(validate(a,c['input']))
            self.assertTrue(validate(b,c['structuredContent']))
    def test_minimum_inputs_deny_extras_and_invalid_date(self):
        self.assertTrue(validate('companyInput',{}))
        self.assertTrue(validate('dailyInput',{}))
        for k in ('company_id','user_id','token','role','write','account'):
            self.assertFalse(validate('dailyInput',{k:'synthetic'}))
            self.assertFalse(validate('companyInput',{k:'synthetic'}))
        self.assertFalse(validate('dailyInput',{'date':'2026-02-30'}))
    def test_decimal_amounts_and_currency_isolated(self):
        d=EXAMPLES['cases'][1]['structuredContent']
        self.assertEqual(d['scope'],'personal')
        self.assertEqual(d['date'],EXAMPLES['cases'][1]['input']['date'])
        self.assertEqual(d['timezone'],'America/Costa_Rica')
        self.assertEqual({v['currency'] for v in d['totals']},{'CRC','USD'})
        for row in d['totals']:
            self.assertEqual(sum(Decimal(row[k]) for k in ('principal','interest','late_interest')),Decimal(row['total']))
        for value in [26000, '26000', '26,000.00']:
            broken=copy.deepcopy(d)
            broken['totals'][0]['total']=value
            self.assertFalse(validate('dailyOutput',broken))
    def test_strict_response_no_pii_or_transport_error_as_zero(self):
        self.assertEqual(EXAMPLES['cases'][0]['untrusted_fields'],['name'])
        x=copy.deepcopy(EXAMPLES['cases'][1]['structuredContent'])
        x['customer_name']='synthetic'
        self.assertFalse(validate('dailyOutput',x))
        x=copy.deepcopy(EXAMPLES['cases'][1]['structuredContent'])
        x['totals'][0]['client_id']='synthetic'
        self.assertFalse(validate('dailyOutput',x))
        self.assertFalse(validate('dailyOutput',{'code':'TIMEOUT','retryable':True}))
        self.assertFalse(validate('dailyOutput',{'code':'ACCESS_DENIED'}))
    def test_personal_or_shared_scope_not_arbitrary_or_proof_of_permission(self):
        x=copy.deepcopy(EXAMPLES['cases'][1]['structuredContent'])
        x['scope']='all-companies'
        self.assertFalse(validate('dailyOutput',x))
        x['scope']='shared'
        self.assertTrue(validate('dailyOutput',x)) # schema conformance only, actual permissions are server responsibility
if __name__=='__main__':
    unittest.main()
