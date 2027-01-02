import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve, dirname } from 'node:path';
import ts from 'typescript';
const native=createRequire(import.meta.url);
const compile=source=>ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
function loader(overrides={}) {
  const cache=new Map();
  function load(path) {
    path=resolve(path);if(cache.has(path))return cache.get(path).exports;
    const module={exports:{}};cache.set(path,module);
    new Function('require','module','exports',compile(readFileSync(path,'utf8')))(id=>{
      if(id in overrides)return overrides[id];
      return id.startsWith('.')?load(resolve(dirname(path),id+'.ts')):native(id);
    },module,module.exports);
    return module.exports;
  }
  return load;
}
const load=loader(),release=load('src/lib/model-release.ts'),models=load('src/features/studio/video-models.ts');
assert.equal(load("src/lib/retired-providers.ts").isRetiredProvider("dreamface-io-video"),true);
assert.equal(load("src/lib/retired-providers.ts").isRetiredProvider("veo-video"),true);
assert.equal(models.videoModelConfig('veo-video'),undefined);
for(const [workflow,providers] of Object.entries(models.VIDEO_PROVIDERS_BY_WORKFLOW)) {
  assert.ok(!providers.includes('dreamface-io-video'));
  assert.ok(!providers.includes('veo-video'));
  if(workflow==='reference-to-video') assert.deepEqual(providers,['kling-4.5-preview-video','muse-video-2','happy-wan-video','heygen-video','seedance-2.5-flash-video']);
  else assert.ok(providers.includes('minimax-h3-max-turbo-video'));
}
assert.ok(!load('src/lib/model-pricing.ts').MODEL_PRICING_ROWS.some(row=>row.provider==='dreamface-io-video'));
assert.ok(!load('src/lib/model-pricing.ts').MODEL_PRICING_ROWS.some(row=>row.provider==='veo-video'));
for (const pack of load('src/lib/billing.ts').CREDIT_PACKS) assert.ok(!pack.examples.some(example=>/Veo/i.test(example.label)));
assert.throws(()=>load('src/lib/video-prompt-enhancement.ts').validatePromptContext({model:'veo-video',mode:'text-to-video',prompt:'A camera pans.',duration:'8s',aspectRatio:'16:9',resolution:'720p'}),/Unsupported/);
const selectors=load('src/features/studio/studio-workspace-config.ts');
const workflows=selectors.WORKFLOW_META;
const normalizeGptImageProvider=load('src/lib/gpt-image-models.ts').normalizeGptImageProvider;
for(const workflow of Object.keys(workflows)) {
  const expectedDefault=selectors.recommendedProviderForWorkflow(workflow);
  assert.ok(!workflows[workflow].providers.includes('dreamface-io-video'));
  assert.equal(selectors.providerForWorkflow(workflow,'dreamface-io-video'),expectedDefault);
  assert.ok(!workflows[workflow].providers.includes('mischief-video'));
  assert.equal(selectors.providerForWorkflow(workflow,'mischief-video'),expectedDefault);
  assert.ok(!workflows[workflow].providers.includes('veo-video'));
  assert.equal(selectors.providerForWorkflow(workflow,'veo-video'),expectedDefault);
}
for(const mode of ['image','video','avatar','audio'])assert.equal(selectors.isProviderAllowedForMode('dreamface-io-video',mode),false);
for(const mode of ['image','video','avatar','audio'])assert.equal(selectors.isProviderAllowedForMode('mischief-video',mode),false);
for(const mode of ['image','video','avatar','audio'])assert.equal(selectors.isProviderAllowedForMode('veo-video',mode),false);
const NextResponse={json:(body,options={})=>({status:options.status||200,body})};
const route=readFileSync('src/app/api/generate/route.ts','utf8');
const prefix=route.slice(route.indexOf('export async function POST'),route.indexOf('    const taskId = generationTaskId'));
const post=new Function('getUserFromBearerToken','isValidBody','isRetiredProvider','NextResponse','exports','normalizeGptImageProvider','MISCHIEF_PROVIDER','MISCHIEF_RETIRED','readRequestJson','saveUserMetaAttribution','extractMetaRequestContext',
 compile(prefix+"throw new Error('Retired request reached generation processing'); } catch(error) { throw error; } }")+'\nreturn exports.POST;')(
 async()=>({id:'fixture'}),()=>true,load('src/lib/retired-providers.ts').isRetiredProvider,NextResponse,{},normalizeGptImageProvider,'mischief-video',true,async request=>request.json(),async()=>false,()=>({}));
for(const provider of ['dreamface-io-video','mischief-video','veo-video'])for(const mode of ['video','avatar','image','audio']) {
 const result=await post({headers:new Headers(),json:async()=>({mode,provider})});assert.equal(result.status,410);assert.equal(result.body.code,'model_retired');
}
assert.equal(native('node:fs').existsSync('src/lib/dreamface-io.ts'),false);
assert.equal(native('node:fs').existsSync('src/lib/studio-i18n-dreamface-io.ts'),false);
console.log('Retired models passed: unavailable in all workspaces, old-link fallback, no public prices, early 410 before any charge, and removed provider/free-allowance modules. No database or paid calls.');
