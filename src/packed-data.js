export async function campusData(name) {
  if (typeof DecompressionStream !== 'undefined') {
    try {
      const response = await fetch(name + '.pack');
      if (response.ok) {
        const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
        return await new Response(stream).json();
      }
    } catch {
      // Static copies and older browsers can still use the original source data.
    }
  }
  const response = await fetch(name + '.json');
  if (!response.ok) throw new Error('Could not load ' + name);
  return response.json();
}
