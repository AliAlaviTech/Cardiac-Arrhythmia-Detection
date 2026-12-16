/* No training. Evaluate the exact browser implementation against SPSS exports. */
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),assert=require('node:assert/strict');
const base=path.resolve(__dirname,'..'), html=fs.readFileSync(path.join(base,'index.html'),'utf8');
const script=id=>{const m=html.match(new RegExp('<script id="'+id+'"[^>]*>([\\s\\S]*?)</script>'));if(!m)throw Error('Missing '+id);return m[1]};
const model=JSON.parse(script('c5-model')), context=vm.createContext({});
vm.runInContext(script('c5-inference'),context);
new vm.Script(script('c5-dashboard'));
const AI=context.ArrhythmiaInference;
function load(file){
  const [header,...rows]=AI.parseCSV(fs.readFileSync(file,'utf8'));
  return rows.map(row=>Object.fromEntries(header.map((h,i)=>[h,row[i]])));
}
const raw=load(process.argv[2]||path.join(base,'data','arrhythmia.csv'));
const sp=load(process.argv[3]||path.join(base,'data','predictions.csv'));
const ids=new Map(raw.map(r=>[r.patient_id,r]));
assert.equal(ids.size,raw.length);assert.equal(new Set(sp.map(r=>r.patient_id)).size,sp.length);assert.equal(raw.length,sp.length);
function compare(useOriginal,onlyTest=false){
  let rows=0,matched_labels=0,confidence_mismatches=0,max_abs_confidence_error=0;
  for(const record of sp){
    if(onlyTest&&record.Partition!=='2_Testing')continue;
    const original=ids.get(record.patient_id);assert.ok(original);assert.equal(+original.arrhythmia,+record.arrhythmia);
    const result=AI.predict(model,useOriginal?original:record);
    rows++;
    if(result.prediction===+record['$C-arrhythmia'])matched_labels++;
    const err=Math.abs(result.confidence-Number(record['$CC-arrhythmia']));
    max_abs_confidence_error=Math.max(err,max_abs_confidence_error);
    if(err>0.00000051)confidence_mismatches++;
  }
  return {rows,matched_labels,label_mismatches:rows-matched_labels,confidence_mismatches,max_abs_confidence_error};
}
const report={method:'Node.js executed exact embedded browser inference; matched by patient_id, which is not an input feature',confidence_tolerance:0.00000051,full_precision:compare(true),full_precision_test:compare(true,true),rounded_export:compare(false),rounded_export_test:compare(false,true)};
assert.equal(report.full_precision.label_mismatches,0);
assert.equal(report.full_precision.confidence_mismatches,0);
const samples=AI.batch(model,model.example_csv);assert.ok(samples.length>0&&samples.every(r=>!r.error));
const missing=Object.fromEntries(model.features.map(f=>[f,model.training_ranges[f].min]));delete missing[model.features[0]];
assert.throws(()=>AI.predict(model,missing),/missing value/);
report.synthetic_batch_rows=samples.length;report.missing_rejected=true;report.dashboard_script_syntax='pass';
console.log(JSON.stringify(report,null,2));
