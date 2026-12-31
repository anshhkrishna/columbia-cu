// Loads data that the build ships gzipped as "<name>.pack" (tools/packed-data.mjs), falling back to the plain file
// where there is no pack or the browser cannot unpack one.
const unpacked = async url => {
  if (typeof DecompressionStream === 'undefined') return null;
  try {
    const response = await fetch(url);
    if (response.ok) return new Response(response.body.pipeThrough(new DecompressionStream('gzip')));
  } catch {
    // Static copies and older browsers can still use the original source data.
  }
  return null;
};
// campusData('world2') reads world2.pack, or else world2.json
export async function campusData(name) {
  try {
    const packed = await unpacked(name + '.pack');
    if (packed) return await packed.json();
  } catch {
    // a pack that does not unpack: read the source
  }
  const response = await fetch(name + '.json');
  if (!response.ok) throw new Error('Could not load ' + name);
  return response.json();
}
// packedBytes('c/m.bin') reads c/m.bin.pack, or else c/m.bin
export async function packedBytes(url) {
  try {
    const packed = await unpacked(url + '.pack');
    if (packed) return await packed.arrayBuffer();
  } catch {
    // a pack that does not unpack: read the source
  }
  const response = await fetch(url);
  if (!response.ok) throw new Error('Could not load ' + url);
  return response.arrayBuffer();
}
