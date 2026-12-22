import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';
import {projectLoader} from './load-project-ts.mjs';
const compile = source => ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } }).outputText;
const module = { exports: {} };
new Function('module', 'exports', compile(readFileSync('src/lib/video-keyframes.ts', 'utf8')))(module, module.exports);
const frames = module.exports;
const omniModule = { exports: {} };
new Function('module','exports',compile(readFileSync('src/lib/gemini-omni.ts','utf8')))(omniModule,omniModule.exports);
const omni = omniModule.exports;
const mischiefModule = { exports: {} };
new Function('require','module','exports',compile(readFileSync('src/lib/mischief.ts','utf8')))(() => ({}),mischiefModule,mischiefModule.exports);
const mischief = mischiefModule.exports;
const speechModule = { exports: {} };
new Function('module','exports',compile(readFileSync('src/lib/gemini-tts.ts','utf8')))(speechModule,speechModule.exports);
const speech = speechModule.exports;
const heygenVoice = projectLoader()('src/lib/heygen-voice.ts');
const providerHelpers = {
  ...projectLoader()('src/lib/seedance-flash.ts'),
  ...projectLoader()('src/lib/happy-wan.ts'),
  ...projectLoader()('src/lib/muse-video.ts'),
  ...projectLoader()('src/lib/seedream-55.ts'),
  ...projectLoader()('src/lib/topaz-video-upscale.ts'),
  ...projectLoader()('src/lib/seed-audio-translation.ts')
};
const route = readFileSync('src/app/api/generate/route.ts', 'utf8');
// Execute the actual endpoint selection/payload builders without loading any external clients.
const source = route.slice(route.indexOf('function isValidBody'), route.indexOf('function buildRequestSettings'));
const billingModule = { exports: {} };
new Function('module','exports',compile(readFileSync('src/lib/generation-billing-normalize.ts','utf8')))(billingModule,billingModule.exports);
const billing = billingModule.exports;
const builders = new Function('videoEndFrameInput', 'isGptImageProvider', 'DREAMFACE_IO_MODEL', 'gptImageEndpoint', ...Object.keys(omni), ...Object.keys(mischief), ...Object.keys(speech), ...Object.keys(heygenVoice), ...Object.keys(billing), ...Object.keys(providerHelpers), compile(source) + '\nreturn { buildFalInput, getModelId };')(frames.videoEndFrameInput, () => false, 'unused', () => 'unused', ...Object.values(omni), ...Object.values(mischief), ...Object.values(speech), ...Object.values(heygenVoice), ...Object.values(billing), ...Object.values(providerHelpers));
const start = 'https://example.invalid/start.png', end = 'https://example.invalid/end.png';
for(const resolution of ['720p','1080p']) for(const imageUrls of [[],[start],[start,end]]) {
 for(const reasoningLevel of [undefined,'low','high']) for(const generateAudio of [undefined,false,true]) {
  const input=builders.buildFalInput({mode:'video',provider:'flux-3-max-video',duration:'20s',ratio:'2:1',resolution,imageUrls,reasoningLevel,generateAudio,seed:42},'Flux motion');
  assert.equal(builders.getModelId('video','flux-3-max-video',Boolean(imageUrls.length)),`blackforestlabs/flux-3-max/${imageUrls.length?'image-to-video':'text-to-video'}`);
  assert.equal(input.duration,20);assert.equal(input.resolution,resolution);assert.equal(input.aspect_ratio,'2:1');
  assert.equal(input.reasoning_level,reasoningLevel==='low'?'low':'high');assert.equal(input.generate_audio,generateAudio!==false);
  assert.equal(input.image_url,imageUrls[0]);assert.equal(input.end_image_url,imageUrls[1]);assert.equal(input.seed,42);
  assert.equal('enable_safety_checker' in input,false);
 }
}
for(const resolution of ['480p','720p','1080p']) for(const hasReferences of [false,true]) {
 for(const enableSafetyChecker of [undefined,false,true]) {
  const body={mode:'video',provider:'grok-video',duration:'15s',ratio:'9:16',resolution,imageUrls:hasReferences?[start]:[],enableSafetyChecker};
  const input=builders.buildFalInput(body,'Test Grok Lite');
  assert.equal(builders.getModelId('video','grok-video',hasReferences),`xai/grok-imagine-video/v1.5/lite/${hasReferences?'image-to-video':'text-to-video'}`);
  assert.equal(input.resolution,resolution);assert.equal(input.duration,15);
  assert.equal(input.enable_safety_checker,enableSafetyChecker===true);
  assert.equal(input.image_url,hasReferences?start:undefined);
  assert.equal(input.aspect_ratio,hasReferences?undefined:'9:16');
  assert.equal('seed' in input,false);assert.equal('end_image_url' in input,false);
 }
}
for (const provider of ['minimax-h3-max-video','minimax-h3-max-turbo-video']) {
  for (const resolution of ['480p','768p','1080p']) for (const imageUrls of [[],[start],[start,end]]) {
    const body={mode:'video',provider,imageUrls,duration:'15s',ratio:'9:16',resolution};
    const input=builders.buildFalInput(body,'Preserve keyframes');
    assert.equal(input.resolution,resolution.toUpperCase());
    assert.equal(input.duration,15);
    assert.equal(input.image_url,imageUrls[0]);
    assert.equal(input.end_image_url,imageUrls[1]);
    assert.equal(builders.getModelId('video',provider,Boolean(imageUrls.length)),
      `minimax/${provider==='minimax-h3-max-video'?'h3-max':'h3-max-turbo'}/${imageUrls.length?'image-to-video':'text-to-video'}`);
  }
}
for (const provider of ['flux-3-max-video', 'minimax-h3-max-video', 'minimax-h3-max-turbo-video', 'seedance-video', 'gemini-omni-flash-video']) {
  assert.equal(frames.videoSupportsEndFrame(provider), true);
  for (const imageUrls of [[], [start], [start, end]]) {
    assert.equal(frames.validateVideoImages(provider, imageUrls), null);
    const input = builders.buildFalInput({ mode: 'video', provider, videoWorkflow: imageUrls.length ? 'image-to-video' : 'text-to-video', imageUrls, duration: '5s', ratio: '16:9', resolution: '480p' }, 'Test motion');
    assert.equal(input.end_image_url, imageUrls[1]);
    if (imageUrls.length) assert.equal(input.image_url, start);
    assert.equal('image_urls' in input, false);
    if (provider.startsWith('minimax')) assert.equal(input.enable_safety_checker, false);
    if (provider.startsWith('gemini') && imageUrls.length) assert.equal(input.resolution, '720p');
  }
  assert.ok(frames.validateVideoImages(provider, [start, end, start]));
}
for (const provider of ['grok-video', 'seedance-mini-video', 'kling-video', 'unknown']) {
  assert.equal(frames.videoSupportsEndFrame(provider), false);
  assert.equal(frames.validateVideoImages(provider, [start]), null);
  assert.ok(frames.validateVideoImages(provider, [start, end]));
  assert.deepEqual(frames.videoEndFrameInput(provider, [start, end]), {});
}
for (const bad of [null, 'url', [null], [''], [123]]) assert.ok(frames.validateVideoImages('seedance-video', bad));
assert.equal(builders.getModelId('video', 'gemini-omni-flash-video', true), 'google/gemini-omni-flash/v1.2/image-to-video');
assert.equal(builders.getModelId('video', 'gemini-omni-flash-video', false), 'google/gemini-omni-flash/v1.2/text-to-video');
const avatar = builders.buildFalInput({ mode: 'avatar', provider: 'minimax-h3-max-turbo-video', imageUrls: [start], duration: '5s', ratio: '16:9' }, 'Speak');
assert.equal(avatar.image_url, start); assert.equal(avatar.end_image_url, undefined);
assert.equal(frames.videoSupportsEndFrame('happy-wan-video'), true);
const happyWanI2v = builders.buildFalInput({ mode: 'video', provider: 'happy-wan-video', videoWorkflow: 'image-to-video', imageUrls: [start, end], duration: '4s', ratio: 'adaptive', resolution: '480p', generateAudio: true }, 'Animate frames');
assert.equal(builders.getModelId('video', 'happy-wan-video', true), 'alibaba/happy-wan/image-to-video');
assert.equal(builders.getModelId('video', 'happy-wan-video', false), 'alibaba/happy-wan/text-to-video');
assert.equal(happyWanI2v.start_image_url, start); assert.equal(happyWanI2v.end_image_url, end); assert.equal(happyWanI2v.audio, true); assert.equal(happyWanI2v.duration, 4); assert.equal(happyWanI2v.resolution, '480p');
assert.equal(frames.videoSupportsEndFrame('muse-video-2'), false);
const museI2v = builders.buildFalInput({ mode: 'video', provider: 'muse-video-2', videoWorkflow: 'image-to-video', imageUrls: [start], duration: '4s', ratio: 'source', resolution: '720p' }, 'Animate painting');
assert.equal(builders.getModelId('video', 'muse-video-2', true), 'meta/muse-video-2/image-to-video');
assert.equal(builders.getModelId('video', 'muse-video-2', false), 'meta/muse-video-2/text-to-video');
assert.equal(museI2v.image_url, start); assert.equal(museI2v.duration, 4); assert.equal(museI2v.resolution, '720p'); assert.equal('aspect_ratio' in museI2v, false);
console.log('Video keyframe checks passed: actual payloads, frame ordering, single-image restrictions, Gemini 1.2 endpoints, Happy Wan keyframes, Muse Video 2 payloads and unchanged H3 safety/Avatar. No paid calls.');
